// Ringkasan dashboard.
function renderSummary() {
  if (!document.getElementById('stat-total')) return;
  setText('stat-total', orders.length);
  setText('stat-waiting', orders.filter((order) => order.status === 'Menunggu').length);
  setText('stat-process', orders.filter((order) => order.status === 'Disetujui').length);
  setText('stat-active', orders.filter((order) => order.status === 'Dipinjam').length);
  setText('stat-done', orders.filter((order) => order.status === 'Dikembalikan').length);
  const list = document.getElementById('recent-list');
  list.replaceChildren();
  const recent = orders.slice(-4).reverse();
  if (!recent.length) {
    const empty = document.createElement('li');
    empty.className = 'list-group-item text-secondary';
    empty.textContent = 'Belum ada peminjaman.';
    list.append(empty);
  }
  recent.forEach((order) => {
    const item = document.createElement('li');
    item.className = 'list-group-item d-flex align-items-center justify-content-between gap-2 py-3';
    const info = document.createElement('div');
    const code = document.createElement('span');
    code.className = 'recent-code';
    code.textContent = order.code;
    const name = document.createElement('span');
    name.className = 'recent-name';
    name.textContent = order.name;
    const fasilitas = document.createElement('small');
    fasilitas.className = 'text-secondary';
    fasilitas.textContent = order.fasilitas;
    info.append(code, name, fasilitas);
    const badge = document.createElement('span');
    badge.className = `status-badge ${badgeClass(order.status)}`;
    badge.textContent = order.status;
    item.append(info, badge);
    list.append(item);
  });
}

renderSummary();

window.addEventListener('storage', (event) => {
  if (event.key !== STORAGE_KEY && event.key !== null) return;
  if (event.storageArea !== window.localStorage) return;

  orders = readOrders();
  renderSummary();
});
