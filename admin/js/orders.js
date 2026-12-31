// Pencarian, perubahan status dan transaksi pada tabel peminjaman.
const body = document.getElementById('order-rows');
const searchField = document.getElementById('order-search');
const statusPicker = document.getElementById('status-filter');
const facilityFilter = document.getElementById('pilih-alat');
const addForm = document.getElementById('add-form');
const addModal = document.getElementById('addModal');
const addAlert = document.getElementById('add-alert');
const facilityPicker = document.getElementById('new-fasilitas');
const nameInput = document.getElementById('new-name');
const codeInput = document.getElementById('new-code');
const quantity = document.getElementById('new-qty');
const newStatus = document.getElementById('new-status');
const warning = document.getElementById('storage-warning');
let quantityDirection = 0;
// Pengelolaan peminjaman dashboard.
function renderOrders() {
  const current = document.activeElement;
  const focusCode = current.dataset.code;
  const search = searchField.value.trim().toLocaleLowerCase('id');
  const statusFilter = statusPicker.value;
  const facility = facilityFilter.value;
  const visible = orders.filter((order) =>
    (!facility || order.fasilitas === facility) &&
    (statusFilter === 'semua' || order.status === statusFilter) &&
    [order.code, order.name, order.fasilitas].some((value) => value.toLocaleLowerCase('id').includes(search))
  );
  if (quantityDirection) visible.sort((a, b) => quantityDirection * (a.qty - b.qty));
  body.replaceChildren();
  if (!visible.length) {
    const row = document.createElement('tr');
    const message = orders.length === 0
      ? 'Belum ada peminjaman. Pilih Tambah peminjaman untuk mencatat yang pertama.'
      : 'Tidak ada peminjaman yang cocok. Ubah kata kunci atau filter.';
    const cell = makeCell(row, 'td', message);
    cell.colSpan = 6;
    cell.className = 'text-center text-secondary py-4';
    body.append(row);
  }
  visible.forEach((order) => {
    const row = document.createElement('tr');
    makeCell(row, 'th', order.code);
    makeCell(row, 'td', order.name);
    makeCell(row, 'td', order.fasilitas);
    makeCell(row, 'td', String(order.qty));
    const statusCell = document.createElement('td');
    const badge = document.createElement('span');
    badge.className = `status-badge ${badgeClass(order.status)} d-block mb-1`;
    badge.textContent = order.status;
    statusCell.append(badge);
    const statusSelect = document.createElement('select');
    statusSelect.className = 'form-select form-select-sm';
    statusSelect.dataset.code = order.code;
    statusSelect.setAttribute('aria-label', `Status peminjaman ${order.code}`);
    const step = statuses.indexOf(order.status);
    statuses.slice(step, step + 2).forEach((status) => {
      const option = document.createElement('option');
      option.value = status;
      option.textContent = status;
      option.selected = order.status === status;
      statusSelect.append(option);
    });
    if (step < statuses.length - 1) statusCell.append(statusSelect);
    row.append(statusCell);
    const actionCell = document.createElement('td');
    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.className = 'btn btn-sm btn-outline-danger';
    deleteButton.textContent = 'Hapus';
    deleteButton.dataset.code = order.code;
    deleteButton.dataset.bsToggle = 'modal';
    deleteButton.dataset.bsTarget = '#deleteModal';
    deleteButton.setAttribute('aria-label', `Hapus peminjaman ${order.code}`);
    actionCell.append(deleteButton);
    row.append(actionCell);
    body.append(row);
  });
  if (focusCode) {
    const targets = body.querySelectorAll('[data-code]');
    const sameRow = [...targets].filter(control => control.dataset.code === focusCode);
    const replacement = sameRow.find(control => control.tagName === current.tagName);
    (replacement || sameRow[0] || statusPicker).focus({ preventScroll: true });
  }
  setText('results-count', `${visible.length} dari ${orders.length} peminjaman ditampilkan`);
}

function syncStatusLink() {
  const url = new URL(location.href);
  if (statuses.includes(statusPicker.value)) url.searchParams.set('status', statusPicker.value);
  else url.searchParams.delete('status');
  history.replaceState(null, '', url);
  renderOrders();
}

function resetFilters() {
  searchField.value = '';
  statusPicker.value = 'semua';
  facilityFilter.value = '';
  syncStatusLink();
}

for (const item of labFacilities) {
  facilityFilter.add(new Option(item.name, item.name));
  facilityPicker.add(new Option(item.name, item.name));
}
const initial = new URLSearchParams(location.search).get('status');
if (statuses.includes(initial)) statusPicker.value = initial;
statusPicker.addEventListener('change', syncStatusLink);
facilityFilter.addEventListener('change', renderOrders);
searchField.addEventListener('input', renderOrders);
document.getElementById('reset-peminjaman').addEventListener('click', () => {
  resetFilters();
  searchField.focus();
});
document.getElementById('urut-jumlah').addEventListener('click', event => {
  quantityDirection = quantityDirection === 1 ? -1 : 1;
  const sort = quantityDirection === 1 ? 'ascending' : 'descending';
  document.getElementById('urut-kolom').setAttribute('aria-sort', sort);
  event.currentTarget.textContent = quantityDirection === 1 ? 'Jumlah ↑' : 'Jumlah ↓';
  renderOrders();
});

// Permintaan yang masih menunggu belum mengambil stok fisik.
function loanProblem(item, qty, status) {
  if (!item) return 'Pilih fasilitas yang ada dalam inventaris.';
  if (status !== 'Dikembalikan' && readConditions()[item.name] === false) {
    return 'Fasilitas sedang dalam perawatan. Pilih fasilitas lain.';
  }
  if (qty > item.units) return 'Kapasitas maksimal ' + item.units + ' unit.';
  if (status === 'Dipinjam') {
    const { remaining } = stockFor(item);
    if (!remaining) return 'Stok habis. Tunggu pengembalian sebelum serah terima.';
    if (qty > remaining) return 'Stok tidak cukup. Tersisa ' + remaining + ' unit.';
  }
  return '';
}

function showStock() {
  const item = labFacilities.find(item => item.name === facilityPicker.value);
  let message = '';
  if (item) {
    const { remaining } = stockFor(item);
    message = readConditions()[item.name] === false
      ? 'Dalam perawatan. Hanya pengembalian yang dapat dicatat.'
      : remaining + ' dari ' + item.units + ' unit tersedia untuk diserahkan.';
  }
  setText('stok-info', message);
}

// Jika penyimpanan gagal, pertahankan data sementara di tab ini.
function refreshOrders() {
  if (warning.hidden) orders = readOrders();
}

function saveChanges(clearFilters = false) {
  warning.hidden = persistOrders();
  if (clearFilters) resetFilters();
  else renderOrders();
}

function refreshPage() {
  refreshOrders();
  renderOrders();
  showStock();
}

window.addEventListener('pageshow', event => {
  if (event.persisted) refreshPage();
});
window.addEventListener('storage', event => {
  if (event.key === STORAGE_KEY || event.key === null) refreshPage();
  if (event.key === CONDITION_KEY) showStock();
});

body.addEventListener('change', event => {
  const select = event.target;
  if (!select.matches('select[data-code]')) return;
  refreshOrders();
  const order = orders.find(row => row.code === select.dataset.code);
  if (!order || select.value !== statuses[statuses.indexOf(order.status) + 1]) {
    renderOrders();
    showToast('Status sudah berubah. Periksa kembali peminjaman ini.');
    return;
  }
  const item = labFacilities.find(item => item.name === order.fasilitas);
  const problem = loanProblem(item, order.qty, select.value);
  if (problem && select.value !== 'Dikembalikan') {
    renderOrders();
    showToast(problem);
    return;
  }
  order.status = select.value;
  saveChanges();
  showToast(`Status ${order.code} diubah menjadi ${order.status}.`);
});

let problemField = null;

function clearProblem() {
  if (problemField) problemField.removeAttribute('aria-invalid');
  problemField = null;
  addAlert.hidden = true;
  addAlert.textContent = '';
}

function showProblem(field, message) {
  clearProblem();
  problemField = field;
  field.setAttribute('aria-invalid', 'true');
  addAlert.textContent = message;
  addAlert.hidden = false;
  field.focus();
}

function duplicateCodeMessage(code) {
  const duplicate = orders.some(order => order.code.toUpperCase() === code);
  return duplicate ? 'Kode ' + code + ' sudah ada. Gunakan kode lain.' : '';
}

// Pertahankan peringatan saat pengguna mengedit kolom lain.
addForm.addEventListener('input', event => {
  if (event.target !== problemField) return;
  if (problemField === codeInput) {
    const message = codeInput.validity.valid
      ? duplicateCodeMessage(codeInput.value.trim().toUpperCase())
      : 'Gunakan PJM- diikuti 3 sampai 5 angka.';
    if (message) {
      addAlert.textContent = message;
      return;
    }
  }
  clearProblem();
});

facilityPicker.addEventListener('change', showStock);
addModal.addEventListener('shown.bs.modal', () => {
  codeInput.focus();
  showStock();
});
addModal.addEventListener('hidden.bs.modal', () => {
  addForm.reset();
  clearProblem();
  showStock();
});

addForm.addEventListener('submit', event => {
  event.preventDefault();
  const invalid = [...addForm.elements].find(field => field.willValidate && !field.checkValidity());
  if (invalid) return showProblem(invalid, 'Periksa kolom ' + invalid.labels[0].textContent.replace('*', '').trim() + '.');
  const name = nameInput.value.trim();
  if (name.length < 2) return showProblem(nameInput, 'Nama peminjam minimal dua karakter.');
  refreshOrders();
  const code = codeInput.value.trim().toUpperCase();
  const duplicate = duplicateCodeMessage(code);
  if (duplicate) return showProblem(codeInput, duplicate);
  const item = labFacilities.find(item => item.name === facilityPicker.value);
  const qty = quantity.valueAsNumber;
  const status = newStatus.value;
  const problem = loanProblem(item, qty, status);
  if (problem) {
    const field = item && readConditions()[item.name] !== false ? quantity : facilityPicker;
    return showProblem(field, problem);
  }
  orders.push({ code, name, fasilitas: item.name, qty, status });
  saveChanges(true);
  bootstrap.Modal.getInstance(addModal).hide();
  showToast('Peminjaman ' + code + ' berhasil ditambahkan.');
});

const deleteModal = document.getElementById('deleteModal');
let pendingDelete;

// Lepas fokus sebelum Bootstrap menyembunyikan modal dari pembaca layar.
for (const modal of [addModal, deleteModal]) {
  modal.addEventListener('hide.bs.modal', () => {
    if (modal.contains(document.activeElement)) document.activeElement.blur();
  });
}
deleteModal.addEventListener('hidden.bs.modal', () => {
  if (document.activeElement === document.body) searchField.focus({ preventScroll: true });
});
deleteModal.addEventListener('show.bs.modal', event => {
  const code = event.relatedTarget?.dataset.code;
  pendingDelete = orders.find(order => order.code === code);
  if (!pendingDelete) return event.preventDefault();
  setText('delete-code', code + ' (' + pendingDelete.name + ')');
});

document.getElementById('confirm-delete').addEventListener('click', () => {
  if (!pendingDelete) return;
  refreshOrders();
  const current = orders.find(order => order.code === pendingDelete.code);
  bootstrap.Modal.getInstance(deleteModal).hide();
  if (!current || JSON.stringify(current) !== JSON.stringify(pendingDelete)) {
    renderOrders();
    showToast('Data sudah berubah atau dihapus di tab lain. Periksa kembali daftar.');
    return;
  }
  orders = orders.filter(order => order.code !== pendingDelete.code);
  saveChanges();
  showToast('Peminjaman ' + pendingDelete.code + ' berhasil dihapus.');
  pendingDelete = null;
});

renderOrders();
