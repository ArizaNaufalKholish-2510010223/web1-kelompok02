// Inventaris lab. Kondisi operasional berbeda dari jumlah unit yang sedang dipinjam.
// Inventaris juga dapat dibuka saat dashboard masih memakai data versi awal.
const inventoryKey = 'labif02-fasilitas-v1';
const inventoryItems = typeof labFacilities !== 'undefined' ? labFacilities : [
  { name: 'Lab Pemrograman', seats: 30, units: 1 },
  { name: 'Lab Jaringan', seats: 24, units: 1 },
  { name: 'Ruang Diskusi', seats: 8, units: 1 },
  { name: 'Laptop praktikum', units: 12 },
  { name: 'Monitor eksternal', units: 6 }
];

function inventoryConditions() {
  if (typeof readConditions === 'function') return readConditions();
  try {
    const data = JSON.parse(localStorage.getItem(inventoryKey));
    if (data && typeof data === 'object' && !Array.isArray(data)) return data;
  } catch { /* Tampilkan kondisi awal bila data tidak dapat dibaca. */ }
  return {};
}

function inventoryStock(item) {
  if (typeof stockFor === 'function') return stockFor(item);
  let borrowed = 0;
  for (const order of orders) {
    if (order.fasilitas === item.name && order.status === 'Dipinjam' && order.qty > 0) {
      borrowed += order.qty;
    }
  }
  return { borrowed, remaining: Math.max(0, item.units - borrowed) };
}

const inventoryRows = document.getElementById('availability-rows');
const conditionFilter = document.getElementById('filter-kondisi');
const inventoryError = document.getElementById('simpan-gagal');
const labels = { ready: 'Siap dipinjam', full: 'Terpakai penuh', repair: 'Dalam perawatan' };
const colors = { ready: 'status-ready', full: 'status-process', repair: 'status-waiting' };
let conditions = inventoryConditions();

function renderAvailability() {
  const focusedIndex = document.activeElement.dataset.index;
  inventoryRows.replaceChildren();
  inventoryItems.forEach((item, index) => {
    const { borrowed, remaining } = inventoryStock(item);
    const maintenance = conditions[item.name] === false;
    let state = remaining ? 'ready' : 'full';
    if (maintenance) state = 'repair';
    if (conditionFilter.value && conditionFilter.value !== state) return;

    const row = inventoryRows.insertRow();
    const title = makeCell(row, 'th', item.name);
    const category = document.createElement('small');
    category.className = 'd-block text-secondary fw-normal';
    category.textContent = item.seats ? 'Ruang' : 'Alat';
    title.append(category);
    makeCell(row, 'td', item.seats ? item.seats + ' kursi' : item.units + ' unit');
    makeCell(row, 'td', String(borrowed));
    makeCell(row, 'td', maintenance ? '0' : String(remaining));
    const badge = document.createElement('span');
    badge.className = 'status-badge ' + colors[state];
    badge.textContent = labels[state];
    row.insertCell().append(badge);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'btn btn-sm btn-outline-primary';
    button.dataset.index = String(index);
    button.textContent = maintenance ? 'Akhiri perawatan' : 'Mulai perawatan';
    button.setAttribute('aria-label', button.textContent + ' ' + item.name);
    row.insertCell().append(button);
  });

  const count = inventoryRows.rows.length;
  if (!count) {
    const empty = inventoryRows.insertRow().insertCell();
    empty.colSpan = 6;
    empty.className = 'text-center text-secondary py-4';
    empty.textContent = 'Tidak ada fasilitas dengan kondisi ini. Coba pilih Semua kondisi.';
  }
  setText('availability-count', count + ' dari ' + inventoryItems.length + ' fasilitas ditampilkan');
  if (focusedIndex !== undefined) {
    const next = inventoryRows.querySelector('[data-index="' + focusedIndex + '"]');
    (next || conditionFilter).focus();
  }
}

function refreshInventory() {
  conditions = inventoryConditions();
  orders = readOrders();
  renderAvailability();
}

inventoryRows.addEventListener('click', event => {
  const button = event.target.closest('button[data-index]');
  if (!button) return;
  const item = inventoryItems[Number(button.dataset.index)];
  const wasInService = conditions[item.name] !== false;
  const current = inventoryConditions();
  if (wasInService !== (current[item.name] !== false)) {
    refreshInventory();
    showToast('Kondisi sudah berubah di tab lain. Periksa kembali sebelum melanjutkan.');
    return;
  }
  orders = readOrders();
  const { borrowed } = inventoryStock(item);
  if (wasInService && borrowed) {
    const message = item.name + ' masih dipinjam (' + borrowed + ' unit). Mulai perawatan dan hentikan peminjaman baru?';
    if (!window.confirm(message)) return;
  }
  const next = { ...current, [item.name]: !wasInService };
  try {
    localStorage.setItem(inventoryKey, JSON.stringify(next));
  } catch {
    inventoryError.textContent = 'Kondisi belum diubah. Izinkan penyimpanan di peramban ini, lalu coba kembali.';
    inventoryError.hidden = false;
    return;
  }
  inventoryError.hidden = true;
  conditions = next;
  renderAvailability();
  showToast(item.name + (wasInService ? ' dalam perawatan.' : ' selesai dirawat.'));
});

conditionFilter.addEventListener('change', renderAvailability);
window.addEventListener('storage', event => {
  if ([STORAGE_KEY, inventoryKey, null].includes(event.key)) refreshInventory();
});
window.addEventListener('pageshow', event => {
  if (event.persisted) refreshInventory();
});
renderAvailability();
