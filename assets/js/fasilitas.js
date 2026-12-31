// Pencarian dan kategori fasilitas.
const filterButtons = document.querySelectorAll('[data-filter]');
const facilityCards = document.querySelectorAll('[data-category]');
const catalogCount = document.querySelector('#menu-count');

if (filterButtons.length && catalogCount) {
  const searchField = document.getElementById('cari-fasilitas');
  let activeCategory = 'semua';
  searchField.addEventListener('input', () => filterCatalog(activeCategory));
  function filterCatalog(category) {
    activeCategory = category;
    const query = searchField.value.trim().replace(/\s+/g, ' ').toLocaleLowerCase('id');
    let visible = 0;
    facilityCards.forEach((card) => {
      const correctType = category === 'semua' || card.dataset.category === category;
      const match = correctType && card.querySelector('h2').textContent.toLowerCase().includes(query);
      card.hidden = !match;
      if (match) visible += 1;
    });
    filterButtons.forEach((button) => {
      const active = button.dataset.filter === category;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    document.getElementById('reset-katalog').hidden = !query && category === 'semua';
    if (!visible) {
      catalogCount.textContent = 'Tidak ada fasilitas yang cocok. Coba kata lain atau hapus filter.';
      return;
    }
    catalogCount.textContent = `${visible} dari ${facilityCards.length} fasilitas ditampilkan`;
  }
  filterButtons.forEach((button) => {
    button.addEventListener('click', () => filterCatalog(button.dataset.filter));
  });
  document.getElementById('reset-katalog').addEventListener('click', () => {
    searchField.value = '';
    filterCatalog('semua');
    searchField.focus();
  });
  filterCatalog('semua');
}

const targetRoom = new URLSearchParams(location.search).get('ruang');
let conditions = {};
try {
  conditions = JSON.parse(localStorage.getItem('labif02-fasilitas-v1')) || {};
} catch { /* Tampilkan status awal ketika penyimpanan tidak tersedia. */ }
for (const card of facilityCards) {
  const name = card.querySelector('h2').textContent;
  const available = conditions[name] !== false;
  card.querySelector('.available').textContent = available ? 'Tersedia' : 'Dalam perawatan';
  if (!available) card.querySelector('.request').hidden = true;
  if (name === targetRoom) {
    card.classList.add('highlight');
    card.scrollIntoView({block: 'center'});
  }
}
