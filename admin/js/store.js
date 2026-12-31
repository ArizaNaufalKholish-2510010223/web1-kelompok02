// Data dan fungsi bersama dashboard. Semua nilai peminjam adalah contoh fiktif.
const STORAGE_KEY = 'labif02-orders-v1';
const CONDITION_KEY = 'labif02-fasilitas-v1';
// Satu ruang dipinjam sebagai satu kesatuan, berapa pun jumlah kursinya.
const labFacilities = [
  { name: 'Lab Pemrograman', seats: 30, units: 1 },
  { name: 'Lab Jaringan', seats: 24, units: 1 },
  { name: 'Ruang Diskusi', seats: 8, units: 1 },
  { name: 'Laptop praktikum', units: 12 },
  { name: 'Monitor eksternal', units: 6 }
];
const statuses = ['Menunggu', 'Disetujui', 'Dipinjam', 'Dikembalikan'];
const seedOrders = [
  { code: 'PJM-001', name: 'Raka Fajar', fasilitas: 'Lab Pemrograman', qty: 1, status: 'Menunggu' },
  { code: 'PJM-002', name: 'Nadia Kirana', fasilitas: 'Lab Jaringan', qty: 1, status: 'Disetujui' },
  { code: 'PJM-003', name: 'Bima Aruna', fasilitas: 'Ruang Diskusi', qty: 1, status: 'Dipinjam' },
  { code: 'PJM-004', name: 'Laras Pertiwi', fasilitas: 'Laptop praktikum', qty: 2, status: 'Dikembalikan' },
  { code: 'PJM-005', name: 'Dian Wira', fasilitas: 'Lab Pemrograman', qty: 1, status: 'Menunggu' },
  { code: 'PJM-006', name: 'Fina Sekar', fasilitas: 'Monitor eksternal', qty: 4, status: 'Disetujui' },
  { code: 'PJM-007', name: 'Tama Surya', fasilitas: 'Lab Jaringan', qty: 1, status: 'Dikembalikan' },
  { code: 'PJM-008', name: 'Alya Nirmala', fasilitas: 'Ruang Diskusi', qty: 1, status: 'Menunggu' },
  { code: 'PJM-009', name: 'Gita Praba', fasilitas: 'Laptop praktikum', qty: 3, status: 'Dipinjam' }
];

function readOrders() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return seedOrders.map((order) => ({ ...order }));
    const saved = JSON.parse(raw);
    if (!Array.isArray(saved)) throw new Error('Format data tidak sesuai');
    return saved.filter((order) => order && typeof order.code === 'string' && typeof order.name === 'string' && typeof order.fasilitas === 'string' && Number.isInteger(order.qty) && order.qty > 0 && statuses.includes(order.status));
  } catch (error) {
    return seedOrders.map((order) => ({ ...order }));
  }
}

let orders = readOrders();

function persistOrders() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
    return true;
  } catch {
    return false;
  }
}

function readConditions() {
  try {
    const saved = JSON.parse(localStorage.getItem(CONDITION_KEY));
    if (saved && typeof saved === 'object' && !Array.isArray(saved)) return saved;
  } catch { /* Kondisi awal berlaku bila penyimpanan tidak tersedia. */ }
  return {};
}

function stockFor(item) {
  const borrowed = orders
    .filter(order => order.fasilitas === item.name && order.status === 'Dipinjam')
    .reduce((sum, order) => sum + order.qty, 0);
  return { borrowed, remaining: Math.max(0, item.units - borrowed) };
}

function badgeClass(status) {
  return { Menunggu: 'status-waiting', Disetujui: 'status-process', Dipinjam: 'status-ready', Dikembalikan: 'status-done' }[status];
}

function setText(id, value) {
  const target = document.getElementById(id);
  if (target) target.textContent = String(value);
}

function makeCell(row, tag, value) {
  const cell = document.createElement(tag);
  if (tag === 'th') cell.scope = 'row';
  cell.textContent = value;
  row.append(cell);
  return cell;
}

function showToast(message) {
  const toast = document.getElementById('success-toast');
  if (!toast) return;
  setText('toast-message', message);
  bootstrap.Toast.getOrCreateInstance(toast).show();
}
