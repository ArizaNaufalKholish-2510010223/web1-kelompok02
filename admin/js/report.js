// Rekap transaksi berdasarkan fasilitas yang dipilih.
const facilityPicker = document.getElementById('report-facility');

const unitMode = document.getElementById('by-unit');

function selectedOrders() {
  const facility = facilityPicker.value;
  return facility ? orders.filter(order => order.fasilitas === facility) : orders;
}

function totalsByStatus(selected) {
  const counts = statuses.map(status => {
    const group = selected.filter(order => order.status === status);
    return unitMode.checked ? group.reduce((sum, order) => sum + order.qty, 0) : group.length;
  });
  const total = counts.reduce((sum, count) => sum + count, 0);
  return { counts, total, label: unitMode.checked ? 'unit' : 'transaksi' };
}

let sortDirection = 0;
const sortUnits = document.getElementById('sort-units');

function renderDetails(selected) {
  const rows = document.getElementById('report-rows');
  const sorted = [...selected];
  if (sortDirection) sorted.sort((a, b) => sortDirection * (a.qty - b.qty));
  rows.replaceChildren();
  setText('detail-count', sorted.length + ' transaksi');
  for (const order of sorted) {
    const row = rows.insertRow();
    makeCell(row, 'th', order.code);
    makeCell(row, 'td', order.fasilitas);
    makeCell(row, 'td', order.status);
    makeCell(row, 'td', String(order.qty));
  }
  if (!sorted.length) {
    const empty = makeCell(rows.insertRow(), 'td', 'Belum ada transaksi untuk ditampilkan.');
    empty.colSpan = 4;
    empty.className = 'py-4 text-center text-secondary';
  }
}

sortUnits.addEventListener('click', () => {
  sortDirection = sortDirection === 1 ? -1 : 1;
  const direction = sortDirection === 1 ? 'ascending' : 'descending';
  document.getElementById('unit-column').setAttribute('aria-sort', direction);
  sortUnits.textContent = sortDirection === 1 ? 'Unit ↑' : 'Unit ↓';
  renderDetails(selectedOrders());
});

// Simpan hanya pilihan laporan di URL, tanpa data pribadi peminjam.
function rememberView() {
  const url = new URL(location.href);
  if (facilityPicker.value) url.searchParams.set('fasilitas', facilityPicker.value);
  else url.searchParams.delete('fasilitas');
  if (unitMode.checked) url.searchParams.set('satuan', 'unit');
  else url.searchParams.delete('satuan');
  if (url.href === location.href) return;
  try {
    history.replaceState(history.state, '', url);
  } catch {
    // Jika perubahan URL dibatasi, pilihan tetap bekerja pada halaman ini.
  }
}

function renderStatusBars() {
  const selected = selectedOrders();
  renderDetails(selected);
  rememberView();
  exportButton.disabled = selected.length === 0;
  for (const button of document.querySelectorAll('#facility-summary button')) {
    const active = button.value === facilityPicker.value;
    button.setAttribute('aria-pressed', String(active));
    button.classList.toggle('active', active);
  }
  document.getElementById('all-facilities').disabled = !facilityPicker.value;
  const { counts, total, label: metric } = totalsByStatus(selected);
  const bars = document.getElementById('status-bars');
  bars.replaceChildren();
  setText('report-count', total > 0 ? total + ' ' + metric + ' dalam pilihan ini' : 'Belum ada peminjaman.');
  if (total <= 0) return;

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
function renderReport(previous = facilityPicker.value) {
  const list = document.getElementById('facility-summary');
  const focused = list.contains(document.activeElement) ? document.activeElement.value : null;
  list.replaceChildren();
  const counts = new Map();
  orders.forEach(order => counts.set(order.fasilitas, (counts.get(order.fasilitas) || 0) + 1));

  facilityPicker.replaceChildren(new Option('Semua fasilitas', ''));
  facilityPicker.disabled = counts.size === 0;
  if (!counts.size) {
    const empty = document.createElement('li');
    empty.className = 'list-group-item text-secondary';
    empty.textContent = 'Belum ada data fasilitas.';
    list.append(empty);
  }
  const facilities = [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'id'));
  facilities.forEach(([name, count]) => {
    facilityPicker.append(new Option(name, name));
    const item = document.createElement('li');
    item.className = 'list-group-item p-0';
    const button = document.createElement('button');
    button.type = 'button';
    button.value = name;
    button.className = 'list-group-item list-group-item-action border-0 d-flex justify-content-between gap-2 py-3';
    button.setAttribute('aria-controls', 'status-bars report-rows');
    const label = document.createElement('span');
    label.className = 'text-break';
    label.textContent = name;
    const value = document.createElement('strong');
    value.className = 'text-nowrap';
    value.textContent = count + ' kali';
    button.append(label, value);
    button.addEventListener('click', () => {
      facilityPicker.value = facilityPicker.value === name ? '' : name;
      renderStatusBars();
      facilityPicker.focus();
    });
    item.append(button);
    list.append(item);
  });
  if (counts.has(previous)) facilityPicker.value = previous;
  renderStatusBars();
  if (focused !== null) {
    const target = [...list.querySelectorAll('button')].find(button => button.value === focused);
    (target || document.getElementById('by-order')).focus({ preventScroll: true });
  }
}

document.getElementById('all-facilities').addEventListener('click', () => {
  facilityPicker.value = '';
  renderStatusBars();
  facilityPicker.focus();
});

document.getElementById('report-mode').addEventListener('change', renderStatusBars);
facilityPicker.addEventListener('change', renderStatusBars);
const exportButton = document.getElementById('export-summary');

// Rekap agregat saja. Lindungi nama fasilitas yang terbaca sebagai rumus spreadsheet.
function csvCell(value) {
  let text = String(value);
  if (/^\s*[=+@-]/.test(text)) text = "'" + text;
  return '"' + text.replaceAll('"', '""') + '"';
}

exportButton.addEventListener('click', () => {
  const selected = selectedOrders();
  if (!selected.length) return;
  const { counts, label } = totalsByStatus(selected);
  const name = facilityPicker.value || 'Semua fasilitas';
  const rows = [['Fasilitas', 'Status', 'Satuan', 'Jumlah']];
  statuses.forEach((status, index) => rows.push([name, status, label, counts[index]]));
  const csv = rows.map(row => row.map(csvCell).join(',')).join('\r\n');
  const file = new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(file);
  const download = document.createElement('a');
  download.href = url;
  download.download = 'rekap-labif-' + label + '.csv';
  document.body.append(download);
  download.click();
  download.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
});

function restoreReport() {
  const query = new URLSearchParams(location.search);
  unitMode.checked = query.get('satuan') === 'unit';
  document.getElementById('by-order').checked = !unitMode.checked;
  orders = readOrders();
  renderReport(query.get('fasilitas') || '');
}

window.addEventListener('storage', event => {
  if (event.key !== STORAGE_KEY && event.key !== null) return;
  if (event.storageArea !== window.localStorage) return;
  orders = readOrders();
  renderReport();
});
window.addEventListener('pageshow', event => {
  if (event.persisted) restoreReport();
});
window.addEventListener('popstate', restoreReport);

restoreReport();
