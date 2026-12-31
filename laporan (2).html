// Inventaris lab dashboard.
const facilities = [
  {
    "name": "Lab Pemrograman",
    "category": "Ruang",
    "capacity": "30 kursi"
  },
  {
    "name": "Lab Jaringan",
    "category": "Ruang",
    "capacity": "24 kursi"
  },
  {
    "name": "Ruang Diskusi",
    "category": "Ruang",
    "capacity": "8 kursi"
  },
  {
    "name": "Laptop praktikum",
    "category": "Alat",
    "capacity": "12 unit"
  },
  {
    "name": "Monitor eksternal",
    "category": "Alat",
    "capacity": "6 unit"
  }
];

function readAvailability() {
  try {
    const saved = JSON.parse(localStorage.getItem('labif02-fasilitas-v1') || '{}');
    if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return {};
    return saved;
  } catch (error) { return {}; }
}

const availability = readAvailability();

function saveAvailability() {
  try { localStorage.setItem('labif02-fasilitas-v1', JSON.stringify(availability)); }
  catch (error) { /* Jika penyimpanan dibatasi, perubahan tetap berlaku selama halaman ini terbuka. */ }
}

function renderAvailability() {
  const body = document.getElementById('availability-rows');
  if (!body) return;
  body.replaceChildren();
  facilities.forEach((item, index) => {
    const isAvailable = availability[item.name] !== false;
    const row = document.createElement('tr');
    makeCell(row, 'th', item.name);
    makeCell(row, 'td', item.category);
    makeCell(row, 'td', item.capacity);
    const stateCell = document.createElement('td');
    const badge = document.createElement('span');
    badge.className = `status-badge ${isAvailable ? 'status-ready' : 'status-waiting'}`;
    badge.textContent = isAvailable ? 'Tersedia' : 'Dalam perawatan';
    stateCell.append(badge);
    row.append(stateCell);
    const actionCell = document.createElement('td');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'btn btn-sm btn-outline-primary';
    button.dataset.index = String(index);
    button.textContent = 'Ubah status';
    button.setAttribute('aria-label', `Ubah status ${item.name}`);
    actionCell.append(button);
    row.append(actionCell);
    body.append(row);
  });
  const count = facilities.filter((item) => availability[item.name] !== false).length;
  setText('availability-count', `${count} dari ${facilities.length} fasilitas tersedia`);
}

function setupAvailabilityPage() {
  const body = document.getElementById('availability-rows');
  if (!body) return;
  body.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-index]');
    if (!button) return;
    const item = facilities[Number(button.dataset.index)];
    if (!item) return;
    availability[item.name] = availability[item.name] === false;
    saveAvailability();
    renderAvailability();
    showToast(`${item.name} kini ${availability[item.name] ? 'tersedia' : 'dalam perawatan'}.`);
  });
  renderAvailability();
}

setupAvailabilityPage();
