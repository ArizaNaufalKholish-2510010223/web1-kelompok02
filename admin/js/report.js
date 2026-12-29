// Visualisasi laporan dashboard. 
function renderReport() {
  const bars = document.getElementById('status-bars');
  if (!bars) return;
  bars.replaceChildren();
  const max = Math.max(1, ...statuses.map((status) => orders.filter((order) => order.status === status).length));
  statuses.forEach((status) => {
    const count = orders.filter((order) => order.status === status).length;
    const wrapper = document.createElement('div');
    wrapper.className = 'report-bar';
    const heading = document.createElement('div');
    heading.className = 'report-bar-head';
    const label = document.createElement('span');
    label.textContent = status;
    const value = document.createElement('span');
    value.textContent = `${count} peminjaman`;
    heading.append(label, value);
    const track = document.createElement('div');
    track.className = 'report-track';
    const fill = document.createElement('span');
    fill.className = 'report-fill';
    fill.style.setProperty('--bar-width', `${(count / max) * 100}%`);
    track.append(fill);
    wrapper.append(heading, track);
    bars.append(wrapper);
  });
  bars.setAttribute('aria-label', statuses.map((status) => `${status}: ${orders.filter((order) => order.status === status).length}`).join('; '));
  const menuList = document.getElementById('facility-summary');
  menuList.replaceChildren();
  const counts = new Map();
  orders.forEach((order) => counts.set(order.fasilitas, (counts.get(order.fasilitas) || 0) + 1));
  if (!counts.size) {
    const empty = document.createElement('li');
    empty.className = 'list-group-item text-secondary';
    empty.textContent = 'Belum ada data fasilitas.';
    menuList.append(empty);
  }
  [...counts.entries()].sort((a, b) => b[1] - a[1]).forEach(([name, count]) => {
    const item = document.createElement('li');
    item.className = 'list-group-item d-flex justify-content-between gap-2 py-3';
    const label = document.createElement('span');
    label.textContent = name;
    const value = document.createElement('strong');
    value.textContent = `${count} kali`;
    item.append(label, value);
    menuList.append(item);
  });
}

renderReport();
