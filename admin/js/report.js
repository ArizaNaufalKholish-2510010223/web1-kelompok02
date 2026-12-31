// Rekap transaksi berdasarkan fasilitas yang dipilih.
const facilityPicker = document.getElementById('report-facility');

function renderStatusBars() {
  const facility = facilityPicker.value;
  const selected = facility ? orders.filter(order => order.fasilitas === facility) : orders;
  const bars = document.getElementById('status-bars');
  bars.replaceChildren();
  const message = selected.length ? selected.length + ' peminjaman' : 'Belum ada peminjaman.';
  setText('report-count', message);
  if (!selected.length) return;

  const counts = statuses.map(status => selected.filter(order => order.status === status).length);
  const total = selected.length;
  statuses.forEach((status, index) => {
    const count = counts[index];
    const wrapper = document.createElement('div');
    wrapper.className = 'report-bar';
    const heading = document.createElement('div');
    heading.className = 'report-bar-head';
    const label = document.createElement('span');
    label.textContent = status;
    const value = document.createElement('span');
    const percent = count * 100 / total;
    const share = percent.toLocaleString('id-ID', { maximumFractionDigits: 1 });
    value.textContent = count + ' · ' + share + '%';
    heading.append(label, value);
    const track = document.createElement('div');
    track.className = 'report-track';
    track.setAttribute('aria-hidden', 'true');
    const fill = document.createElement('span');
    fill.className = 'report-fill';
    fill.style.setProperty('--bar-width', percent + '%');
    track.append(fill);
    wrapper.append(heading, track);
    bars.append(wrapper);
  });
}

// Daftar frekuensi mencakup seluruh transaksi, termasuk yang telah dikembalikan.
function renderReport() {
  const list = document.getElementById('facility-summary');
  list.replaceChildren();
  const counts = new Map();
  orders.forEach(order => counts.set(order.fasilitas, (counts.get(order.fasilitas) || 0) + 1));

  const previous = facilityPicker.value;
  facilityPicker.replaceChildren(new Option('Semua fasilitas', ''));
  facilityPicker.disabled = counts.size === 0;
  if (!counts.size) {
    const empty = document.createElement('li');
    empty.className = 'list-group-item text-secondary';
    empty.textContent = 'Belum ada data fasilitas.';
    list.append(empty);
  }
  const facilities = [...counts.entries()].sort((a, b) => b[1] - a[1]);
  facilities.forEach(([name, count]) => {
    facilityPicker.append(new Option(name, name));
    const item = document.createElement('li');
    item.className = 'list-group-item d-flex justify-content-between gap-2 py-3';
    const label = document.createElement('span');
    label.className = 'text-break';
    label.textContent = name;
    const value = document.createElement('strong');
    value.className = 'text-nowrap';
    value.textContent = count + ' kali';
    item.append(label, value);
    list.append(item);
  });
  if (counts.has(previous)) facilityPicker.value = previous;
  renderStatusBars();
}

facilityPicker.addEventListener('change', renderStatusBars);
window.addEventListener('storage', (event) => {
  if (event.key !== STORAGE_KEY && event.key !== null) return;
  if (event.storageArea !== window.localStorage) return;
  orders = readOrders();
  renderReport();
});

renderReport();
