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
