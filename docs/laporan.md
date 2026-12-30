# Draf laporan Lab Informatika · Kelompok 02

## Pendahuluan

Lab Informatika merupakan laboratorium komputer fiktif untuk praktikum di Gedung B, lantai 2. Mahasiswa memeriksa jadwal, tata tertib, dan fasilitas. Asisten lab memantau peminjaman ruang dan alat melalui dashboard. Data yang digunakan dalam pengujian merupakan data simulasi.

## Perancangan

[Peta situs dan rancangan dua ukuran layar](proposal.pdf) mencakup Beranda dan halaman Data Peminjaman. Situs publik memakai Manrope, warna teks #101E3C, dan warna aksi #2155E7. Data peminjaman terdiri atas kode, nama peminjam, fasilitas, jumlah unit, dan status.

## Implementasi Profil Lab

Halaman [Profil Lab](../tentang.html) menggunakan elemen semantik dan penanda navigasi aktif (S1–S2). Foto laptop memiliki teks alternatif serta ukuran intrinsik (S3). Video tanpa suara dilengkapi kontrol dan transkrip singkat untuk mengikuti langkah penyaringan jadwal (S4). Tabel praktikum memakai caption, kepala tabel, dan scope pada judul kolom serta baris (S5).

Warna dan font utama mengikuti variabel pada lembar gaya bersama. Grid menempatkan tabel dan panduan berdampingan pada layar lebar lalu menumpuk keduanya pada layar sempit (S7–S9).

## Implementasi Laporan admin

[Laporan peminjaman](../admin/laporan.html) menggunakan Bootstrap lokal, dua kartu responsif, dan daftar frekuensi fasilitas (D1–D5). Saat pilihan fasilitas berubah, fungsi `renderStatusBars` menyaring transaksi, menghitung masing-masing status, dan memperbarui teks serta panjang batang. Nama fasilitas ditampilkan sebagai teks. Daftar di samping grafik tetap memuat semua fasilitas agar pengguna bisa membandingkan frekuensi penggunaan.

## Pengujian integrasi bagian B

Pengujian lokal pada 30 Desember 2026 memakai Chromium melalui Playwright dan Nu HTML Checker.

| Pengujian | Kondisi | Hasil |
| --- | --- | --- |
| Profil Lab dan Laporan | Lebar 375, 768, dan 1280 piksel | Kedua halaman muat tanpa gulir horizontal. |
| HTML dan console | Profil Lab dan Laporan | Validator dan console tidak melaporkan error pada alur yang diuji. |
| Menu dan media | Keyboard pada Profil Lab | Escape menutup menu dan mengembalikan fokus. Video dapat diputar dan tautan menuju jadwal berfungsi. |
| Filter fasilitas | Data contoh awal | Semua fasilitas mencakup 9 transaksi. Laptop praktikum menampilkan 1 transaksi Dipinjam dan 1 Dikembalikan. |
| Data antartab | Pilihan dipertahankan lalu data dikosongkan | Grafik mengikuti data baru. Saat kosong, pilihan dinonaktifkan dan pesan kosong muncul. |

Pengujian antartab menggunakan perubahan penyimpanan peramban yang disimulasikan. Pengujian melalui formulir dan tabel Peminjaman menunggu integrasi anggota C.

## Pembagian kerja dan refleksi

[Pembagian halaman](pembagian-commit.md) dan [logbook](logbook.md) mencatat tanggung jawab anggota. Riwayat implementasi awal tersedia di [PR #1](https://github.com/ArizaNaufalKholish-2510010223/web1-kelompok02/pull/1) dan [PR #2](https://github.com/ArizaNaufalKholish-2510010223/web1-kelompok02/pull/2). Jumlah kontribusi akhir dan refleksi pribadi menunggu peninjauan masing-masing anggota.

## Penggunaan AI dan sumber

Codex membantu menyesuaikan draf proyek ke tema laboratorium komputer. Contoh permintaan pengguna adalah mengganti tema menjadi tema 2. Pada tahap integrasi, Codex membantu memeriksa konflik logbook, memperbarui Profil dan Laporan, serta menjalankan pengujian. [README](../README.md) mencantumkan sumber aset.

## Status laporan

Dokumen ini masih berupa draf. Bagian Kontak, Fasilitas, pengelolaan data, hasil Lighthouse, lampiran pengujian akhir, dan refleksi individu menunggu integrasi kelompok sebelum ekspor PDF.
