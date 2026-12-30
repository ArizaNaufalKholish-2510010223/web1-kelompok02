// Interaksi situs publik: navigasi ponsel.
const menuToggle = document.querySelector('.menu-toggle');
const primaryNav = document.querySelector('.primary-nav');

if (menuToggle && primaryNav) {
  function setMenuOpen(isOpen) {
    primaryNav.classList.toggle('is-open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi');
  }

  menuToggle.addEventListener('click', () => {
    setMenuOpen(!primaryNav.classList.contains('is-open'));
  });
  primaryNav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenuOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !primaryNav.classList.contains('is-open')) return;
    setMenuOpen(false);
    menuToggle.focus();
  });
}

const dayPicker = document.querySelector('#hari');
dayPicker?.addEventListener('change', () => {
  const entries = document.querySelectorAll('[data-day]');
  for (const entry of entries) {
    entry.hidden = dayPicker.selectedIndex !== 0 && entry.dataset.day !== dayPicker.value;
  }
  document.getElementById('empty').hidden = [...entries].some(entry => !entry.hidden);
});

function markSection() {
  const home = document.querySelector('.primary-nav a[href="index.html"]');
  const schedule = document.querySelector('.primary-nav a[href$="#jadwal"]');
  if (!dayPicker || !home || !schedule) return;
  const onSchedule = location.hash === '#jadwal';
  home.removeAttribute('aria-current');
  schedule.removeAttribute('aria-current');
  (onSchedule ? schedule : home).setAttribute('aria-current', onSchedule ? 'location' : 'page');
}
window.addEventListener('hashchange', markSection);
markSection();
