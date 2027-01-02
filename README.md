# LabIF — Laboratorium Komputer Prodi Informatika

**Kelompok 02 · Kelas 3A · Pemrograman Web 1 (TIF1303) · Tema 2**

[Buka situs di GitHub Pages](https://arizanaufalkholish-2510010223.github.io/web1-kelompok02/) · [Buka dashboard admin](https://arizanaufalkholish-2510010223.github.io/web1-kelompok02/admin/)

LabIF adalah situs laboratorium komputer fiktif. Mahasiswa dapat melihat jadwal praktikum, membaca tata tertib, dan mencari ruang atau alat. Asisten lab menggunakan dashboard untuk mencatat peminjaman, memeriksa persediaan, dan melihat laporan.

Formulir Kontak hanya menyimulasikan pengajuan. Data tidak dikirim ke server. Asisten mencatat peminjaman melalui dashboard yang menyimpan data contoh di `localStorage` pada peramban yang digunakan.

## Anggota dan pembagian tugas

| Peran | Anggota | Tanggung jawab |
| --- | --- | --- |
| A | Ariza Naufal Kholish | Ketua dan integrator, Beranda, jadwal, navigasi, Ringkasan, dan publikasi GitHub Pages |
| B | Desti Fatimatuzzahra | Profil Lab, tata tertib, video panduan, Laporan peminjaman, dan dokumentasi |
| C | Muhammad Shaufi | Formulir Kontak, validasi, pencarian, filter, penambahan, penghapusan, dan pengembalian pinjaman |
| D | Muhammad Nabil Syahriza | Katalog dan filter Fasilitas, Inventaris, uji silang, dan dokumentasi |

## Peta halaman

Keempat halaman publik dan keempat halaman dashboard sudah digabungkan ke cabang `main` dan tersedia di GitHub Pages. Tautan pada tabel membuka halaman yang bisa langsung dicoba.

| Bagian | Situs publik | Dashboard admin |
| --- | --- | --- |
| A | [Beranda dan jadwal praktikum](https://arizanaufalkholish-2510010223.github.io/web1-kelompok02/index.html) | [Ringkasan](https://arizanaufalkholish-2510010223.github.io/web1-kelompok02/admin/index.html) |
| B | [Profil Lab dan tata tertib](https://arizanaufalkholish-2510010223.github.io/web1-kelompok02/tentang.html) | [Laporan peminjaman](https://arizanaufalkholish-2510010223.github.io/web1-kelompok02/admin/laporan.html) |
| C | [Kontak dan pengajuan](https://arizanaufalkholish-2510010223.github.io/web1-kelompok02/kontak.html) | [Peminjaman](https://arizanaufalkholish-2510010223.github.io/web1-kelompok02/admin/data.html) |
| D | [Fasilitas](https://arizanaufalkholish-2510010223.github.io/web1-kelompok02/fasilitas.html) | [Inventaris](https://arizanaufalkholish-2510010223.github.io/web1-kelompok02/admin/fasilitas.html) |

## Menjalankan LabIF secara lokal

1. Unduh atau kloning repositori ini. Buka terminal di folder yang berisi `index.html` dan `admin/`.
2. Jalankan perintah berikut dengan Python 3. Di Windows, gunakan `py` jika Python dipasang melalui Python Launcher.

   ```sh
   python -m http.server 8000 --bind 127.0.0.1
   ```

3. Buka [Beranda lokal](http://127.0.0.1:8000/) atau [Ringkasan lokal](http://127.0.0.1:8000/admin/).
4. Tekan `Ctrl+C` di terminal untuk menghentikan server.

## Mencoba fitur

1. Di **Beranda**, pilih **Selasa** untuk melihat pesan saat tidak ada praktikum. Tekan **Tampilkan semua hari** untuk memulihkan tiga jadwal.
2. Di **Profil Lab**, buka tata tertib, tabel praktikum, dan video panduan penggunaan filter jadwal.
3. Di **Fasilitas**, cari laptop lalu buka formulir pengajuan. Pastikan **Laptop praktikum** sudah terpilih di halaman **Kontak**.
4. Buka **Dashboard admin** dari bagian bawah Beranda. Pada data awal, **Ringkasan** menampilkan sembilan transaksi, dua di antaranya berstatus **Dipinjam**.
5. Di **Laporan**, pilih **Laptop praktikum**. Pada data awal, satu transaksi berstatus **Dipinjam** dan satu **Dikembalikan**.
6. Buka **Peminjaman** dan **Ringkasan** di dua tab pada profil peramban yang sama. Gunakan GitHub Pages untuk keduanya atau jalankan keduanya dari server lokal yang sama. Ubah status satu transaksi dan periksa perubahan pada kartu Ringkasan tanpa memuat ulang halaman.

## Dokumentasi

- [Proposal kelompok](docs/proposal.pdf)
- [Laporan tugas akhir dan lampiran pengujian](docs/laporan.pdf)
- [Logbook kelompok](docs/logbook.md)
- [Bukti uji ulang Lighthouse Mobile dan pemeriksaan HTML](docs/uji-ulang/)

## Sumber aset dan pustaka

- Dashboard menggunakan Bootstrap 5.3.9 yang disimpan di `admin/vendor/` dengan [lisensi MIT](admin/vendor/bootstrap-license.txt).
- Font [Manrope](https://github.com/google/fonts/tree/main/ofl/manrope) digunakan dalam format WOFF2 dengan [SIL Open Font License](assets/OFL.txt).
- Ilustrasi laboratorium di Beranda dibuat menggunakan OpenAI ImageGen. Versi 480 dan 800 piksel berasal dari [ilustrasi asli](assets/img/studio.webp). Ikon dibuat untuk proyek ini.
- Foto dari Unsplash disimpan sebagai WebP. Sumber foto meliputi [lab](https://images.unsplash.com/photo-1531297484001-80022131f5a1), [kode](https://images.unsplash.com/photo-1461749280684-dccba630e2f6), [jaringan](https://images.unsplash.com/photo-1558494949-ef010cbdcc31), [laptop](https://images.unsplash.com/photo-1496181133206-80ce9b88a853), [meja](https://images.unsplash.com/photo-1497366754035-f200968a6e72), dan [layar](https://images.unsplash.com/photo-1517694712202-14dd9538aa97).
- [Video panduan jadwal](assets/media/panduan-jadwal.webm) direkam dari Beranda LabIF. Transkrip singkat tersedia di bawah video pada halaman Profil Lab.

Bagian 8 pada [laporan kelompok](docs/laporan.pdf) menjelaskan penggunaan alat bantu AI selama pengerjaan proyek.
