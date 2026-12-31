# Pesan nama hilang saat kolom lain diisi

Bagian C • S6 dan S10 • [Halaman](../labif/kontak.html) • [Kode yang diperiksa](../labif/assets/js/kontak.js)

## Coba sebelum mengedit

Buka Kontak. Klik Periksa permintaan saat formulir masih kosong. Setelah pesan nama muncul, isi hanya Email kampus dengan uji@example.org.

## Hasil pada versi awal

Pesan “Nama minimal tiga karakter.” hilang dan penanda aria-invalid pada nama terhapus walaupun nama masih kosong.

## Bagian yang perlu ditelusuri

Periksa penanganan input pada contactForm dan submit. Tentukan kolom mana yang memicu pesan. Bedakan pesan validasi dari ringkasan simulasi yang sukses.

## Selesai jika

- [ ] Biarkan nama kosong lalu isi email. Pesan nama dan penanda kesalahannya tetap terlihat.
- [ ] Ketik dua huruf di Nama peminjam. Pesan masih berlaku. Ketik nama lengkap dan pastikan pesan lama hilang.
- [ ] Kirim lagi saat fasilitas belum dipilih. Fokus berpindah ke isian yang perlu diperbaiki.
- [ ] Setelah simulasi berhasil, mulai mengisi permintaan baru. Ringkasan lama menghilang.

Tulis hasil pengujianmu di [catatan uji](uji.txt). Untuk tugas berikutnya, lanjutkan dari kode yang sudah diperbaiki.

Usulan judul setelah perubahan diuji

**Pertahankan pesan kesalahan pada kolom kontak yang belum valid**
