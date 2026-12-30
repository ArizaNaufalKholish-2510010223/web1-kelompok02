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
if (dayPicker) {
  const scheduleList = document.getElementById('daftar-jadwal');
  const entries = scheduleList.querySelectorAll('[data-day]');
  const result = document.getElementById('hasil-jadwal');
  const resetDay = document.getElementById('reset-hari');

  function filterSchedule() {
    const allDays = dayPicker.selectedIndex === 0;
    let count = 0;
    for (const entry of entries) {
      entry.hidden = !allDays && entry.dataset.day !== dayPicker.value;
      if (!entry.hidden) count++;
    }

    scheduleList.hidden = count === 0;
    resetDay.hidden = allDays;
    const period = allDays ? 'untuk semua hari' : 'hari ' + dayPicker.value;
    result.textContent = count ? count + ' praktikum ' + period : 'Tidak ada praktikum ' + period + '.';
  }

  dayPicker.addEventListener('change', filterSchedule);
  resetDay.addEventListener('click', () => {
    dayPicker.selectedIndex = 0;
    filterSchedule();
    dayPicker.focus();
  });
  filterSchedule();
}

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
