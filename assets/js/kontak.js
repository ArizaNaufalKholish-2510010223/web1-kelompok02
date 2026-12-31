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
  dateField.min = new Date(Date.now() + 8 * 3600000).toISOString().slice(0, 10);
  const day = dateField.valueAsDate?.getUTCDay();
  dateField.setCustomValidity(day === 0 || day === 6 ? 'Pilih Senin sampai Jumat.' : '');
  const reversed = start.value && end.value && end.value <= start.value;
  end.setCustomValidity(reversed ? 'Jam selesai harus setelah jam mulai.' : '');
}

function checkForm() {
  checkPeriod();
  checkAvailability();
  nameField.setCustomValidity(nameField.value.trim().length < 3 ? 'Nama minimal tiga karakter.' : '');
  purpose.setCustomValidity(purpose.value.trim().length < 10 ? 'Jelaskan keperluan minimal sepuluh karakter.' : '');
}

contactForm.addEventListener('input', event => {
  feedback.hidden = true;
  contactForm.querySelector('[aria-invalid]')?.removeAttribute('aria-invalid');
  if (event.target === nameField || event.target === purpose) event.target.setCustomValidity('');
  checkPeriod();
});
itemField.addEventListener('change', checkAvailability);
window.addEventListener('pageshow', () => {
  checkPeriod();
  checkAvailability();
});
window.addEventListener('storage', event => {
  if (event.key === 'labif02-fasilitas-v1' || event.key === null) {
    checkAvailability();
    if (itemField.hasAttribute('aria-invalid') && itemField.validity.valid) {
      itemField.removeAttribute('aria-invalid');
      feedback.hidden = true;
    }
  }
});

contactForm.addEventListener('submit', event => {
  event.preventDefault();
  checkForm();
  const invalid = [...contactForm.elements].find(field => field.willValidate && !field.checkValidity());
  feedback.hidden = false;
  feedback.classList.toggle('is-success', !invalid);
  if (invalid) {
    let message = 'Periksa kolom ' + invalid.labels[0].textContent + '.';
    if (invalid === dateField && invalid.validity.rangeUnderflow) message = 'Pilih hari ini atau tanggal berikutnya.';
    if (invalid === start || invalid === end) message = 'Pilih waktu dalam jam layanan 08.00–16.00 WITA.';
    if (invalid.validity.customError) message = invalid.validationMessage;
    feedback.textContent = message;
    invalid.setAttribute('aria-invalid', 'true');
    invalid.focus();
    return;
  }
  const date = dateField.valueAsDate.toLocaleDateString('id-ID', { dateStyle: 'long', timeZone: 'UTC' });
  feedback.textContent = `Simulasi valid untuk ${nameField.value.trim()} · ${itemField.value} · ${date}, ${start.value}–${end.value} WITA. Data tidak dikirim atau disimpan.`;
  contactForm.reset();
  checkAvailability();
});
checkPeriod();
checkAvailability();
