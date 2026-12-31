// Jam operasional mengikuti WITA meski perangkat memakai zona waktu lain.
function waktuLab() {
  const lokal = new Date(Date.now() + 8 * 3600000);
  return {
    hari: lokal.getUTCDay(),
    menit: lokal.getUTCHours() * 60 + lokal.getUTCMinutes()
  };
}

function perbaruiLayanan() {
  const { hari, menit } = waktuLab();
  const hariKerja = hari >= 1 && hari <= 5;
  const buka = hariKerja && menit >= 480 && menit < 960;
  let keterangan = 'Buka Senin pukul 08.00 WITA';
  if (buka) keterangan = 'Tutup pukul 16.00 WITA';
  else if (hariKerja && menit < 480) keterangan = 'Buka pukul 08.00 WITA';
  else if (hariKerja && hari < 5) keterangan = 'Buka besok pukul 08.00 WITA';

  document.getElementById('status-lab').textContent = buka ? 'Sedang buka' : 'Tutup';
  document.getElementById('jam-lab').textContent = keterangan;
  document.getElementById('layanan').hidden = false;
}

perbaruiLayanan();
window.addEventListener('pageshow', perbaruiLayanan);
window.setInterval(perbaruiLayanan, 30000);

const daftarAturan = document.getElementById('daftar-aturan');
const langkah = [...daftarAturan.querySelectorAll('input')];
const ulangi = document.getElementById('reset-aturan');

function hitungLangkah() {
  const jumlah = langkah.filter(kotak => kotak.checked).length;
  document.getElementById('progres-aturan').textContent = jumlah === langkah.length
    ? 'Semua langkah selesai.'
    : jumlah + ' dari ' + langkah.length + ' langkah selesai';
  ulangi.hidden = jumlah === 0;
}

daftarAturan.addEventListener('change', hitungLangkah);
ulangi.addEventListener('click', () => {
  langkah.forEach(kotak => { kotak.checked = false; });
  hitungLangkah();
  langkah[0].focus();
});
document.getElementById('kontrol-aturan').hidden = false;
window.addEventListener('pageshow', hitungLangkah);
hitungLangkah();

const ruangPraktikum = document.getElementById('ruang-praktikum');
const jadwal = [...document.querySelectorAll('#tabel-praktikum tbody tr')];
const namaRuang = baris => baris.querySelector('small').textContent;
for (const nama of new Set(jadwal.map(namaRuang))) {
  ruangPraktikum.add(new Option(nama, nama));
}

function saringJadwal() {
  let jumlah = 0;
  for (const baris of jadwal) {
    baris.hidden = ruangPraktikum.value !== '' && namaRuang(baris) !== ruangPraktikum.value;
    if (!baris.hidden) jumlah++;
  }
  document.getElementById('jumlah-praktikum').textContent = jumlah + ' sesi per minggu (WITA)';
  perbaruiAgenda();
}

function menitSejakTengahMalam(waktu) {
  const [jam, menit] = waktu.dateTime.split(':').map(Number);
  return jam * 60 + menit;
}

// Hitung jarak ke awal sesi. Sesi yang sudah selesai berulang minggu depan.
function perbaruiAgenda() {
  const { hari, menit } = waktuLab();
  const agenda = document.getElementById('agenda-lab');
  let terdekat = Infinity;
  let pesan = '';
  for (const baris of jadwal) {
    if (baris.hidden) continue;
    const [mulai, selesai] = [...baris.querySelectorAll('time')].map(menitSejakTengahMalam);
    let hariLagi = (Number(baris.dataset.hari) - hari + 7) % 7;
    if (hariLagi === 0 && menit >= selesai) hariLagi = 7;
    const jarak = hariLagi * 1440 + mulai - menit;
    if (jarak >= terdekat) continue;
    terdekat = jarak;
    const mataKuliah = baris.cells[2].firstChild.textContent;
    const hariSesi = baris.cells[0].textContent;
    const kapan = hariLagi === 0 ? 'hari ini' : hariSesi + (hariLagi === 7 ? ' depan' : '');
    const awalan = jarak <= 0 ? 'Sedang berlangsung' : 'Berikutnya';
    pesan = awalan + ' · ' + mataKuliah + ', ' + kapan + ' ' + baris.cells[1].textContent + ' WITA.';
  }
  if (agenda.textContent !== pesan) agenda.textContent = pesan;
}

document.getElementById('kontrol-ruang').hidden = false;
ruangPraktikum.addEventListener('change', saringJadwal);
window.addEventListener('pageshow', saringJadwal);
saringJadwal();

window.setInterval(perbaruiAgenda, 30000);
