// Simulasi lokal. Tidak ada data identitas yang disimpan atau dikirim.
const contactForm = document.querySelector('#contact-form');
const feedback = document.querySelector('#form-feedback');
const dateField = document.querySelector('#tanggal');
const itemField = document.querySelector('#item');
const nameField = document.querySelector('#nama');
const purpose = document.querySelector('#tujuan');
const start = document.querySelector('#mulai');
const end = document.querySelector('#selesai');
const itemHint = document.querySelector('#item-hint');
const requestedItem = new URLSearchParams(location.search).get('item');

if ([...itemField.options].some(option => option.value === requestedItem)) {
  itemField.value = requestedItem;
}

function checkAvailability() {
  let conditions = {};
  try {
    conditions = JSON.parse(localStorage.getItem('labif02-fasilitas-v1')) || {};
  } catch { /* Gunakan kondisi awal bila penyimpanan tidak tersedia. */ }
  const blocked = conditions[itemField.value] === false;
  const message = blocked ? 'Fasilitas sedang dalam perawatan. Pilih ruang atau alat lain.' : '';
  itemField.setCustomValidity(message);
  itemHint.hidden = !blocked;
  itemHint.textContent = message;
}

function checkPeriod() {
  // WITA selalu UTC+8, termasuk saat perangkat pengguna memakai zona waktu lain.
  const nowWita = new Date(Date.now() + 8 * 3600000).toISOString();
  const today = nowWita.slice(0, 10);
  const currentMinute = nowWita.slice(11, 16);
  dateField.min = today;
  const day = dateField.valueAsDate?.getUTCDay();
  dateField.setCustomValidity(day === 0 || day === 6 ? 'Pilih Senin sampai Jumat.' : '');

  // Input waktu memakai HH:mm. Menit yang sedang berjalan masih boleh dipilih.
  const past = dateField.value === today && start.value && start.value < currentMinute;
  const withinHours = !start.validity.rangeUnderflow && !start.validity.rangeOverflow;
  let message = '';
  if (past && withinHours) {
    message = currentMinute >= '16:00'
      ? 'Layanan hari ini sudah tutup. Pilih hari kerja berikutnya.'
      : 'Jam mulai sudah lewat. Pilih pukul ' + currentMinute + ' WITA atau setelahnya.';
  }
  start.setCustomValidity(message);

  const reversed = start.value && end.value && end.value <= start.value;
  end.setCustomValidity(reversed ? 'Jam selesai harus setelah jam mulai.' : '');
}

function checkText() {
  nameField.setCustomValidity(nameField.value.trim().length < 3 ? 'Nama minimal tiga karakter.' : '');
  purpose.setCustomValidity(purpose.value.trim().length < 10 ? 'Jelaskan keperluan minimal sepuluh karakter.' : '');
}

function errorMessage(field) {
  if (field.validity.customError) return field.validationMessage;
  if (field === dateField && field.validity.rangeUnderflow) return 'Pilih hari ini atau tanggal berikutnya.';
  if (field === start || field === end) return 'Pilih waktu dalam jam layanan 08.00–16.00 WITA.';
  return 'Periksa kolom ' + field.labels[0].textContent + '.';
}

// Satu pesan menjelaskan kolom pertama yang bermasalah saat dikirim.
let errorField = null;

function clearError() {
  if (!errorField) return;
  errorField.removeAttribute('aria-invalid');
  errorField.removeAttribute('aria-errormessage');
  errorField = null;
  feedback.hidden = true;
}

function refreshError() {
  if (!errorField) return;
  if (errorField.validity.valid) return clearError();
  const message = errorMessage(errorField);
  if (feedback.textContent !== message) feedback.textContent = message;
}

contactForm.addEventListener('input', event => {
  if (feedback.classList.contains('is-success')) {
    feedback.hidden = true;
    feedback.classList.remove('is-success');
  }
  if (event.target === nameField || event.target === purpose) checkText();
  if (event.target === itemField) checkAvailability();
  checkPeriod();
  refreshError();
});

window.addEventListener('pageshow', () => {
  checkPeriod();
  checkAvailability();
  refreshError();
});
window.addEventListener('storage', event => {
  if (event.key === 'labif02-fasilitas-v1' || event.key === null) {
    checkAvailability();
    refreshError();
  }
});

contactForm.addEventListener('submit', event => {
  event.preventDefault();
  checkPeriod();
  checkText();
  checkAvailability();
  clearError();
  errorField = [...contactForm.elements].find(field => field.willValidate && !field.checkValidity());
  feedback.hidden = false;
  feedback.classList.toggle('is-success', !errorField);
  if (errorField) {
    feedback.textContent = errorMessage(errorField);
    errorField.setAttribute('aria-invalid', 'true');
    errorField.setAttribute('aria-errormessage', feedback.id);
    errorField.focus();
    return;
  }
  const date = dateField.valueAsDate.toLocaleDateString('id-ID', { dateStyle: 'long', timeZone: 'UTC' });
  feedback.textContent = `Simulasi valid untuk ${nameField.value.trim()} · ${itemField.value} · ${date}, ${start.value}–${end.value} WITA. Data tidak dikirim atau disimpan.`;
  contactForm.reset();
  checkAvailability();
});
checkPeriod();
checkAvailability();
