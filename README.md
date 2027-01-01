# Lab Informatika · Kelompok 02

Tema 2, Laboratorium Komputer Prodi. Antarmuka fiktif untuk Pemrograman Web 1. Formulir berjalan sebagai simulasi. Dashboard menyimpan data contoh di localStorage pada peramban yang digunakan.

| Peran | Anggota | Tugas |
|---|---|---|
| A | Ariza Naufal Kholish | Ketua dan integrator • Beranda, Ringkasan, navigasi, integrasi, Pages |
| B | Desti Fatimatuzzahra | Profil dan tata tertib • Laporan, dokumentasi kelompok |
| C | Muhammad Shaufi | Kontak dan validasi • Peminjaman, pencarian, filter, tambah, hapus, pengembalian |
| D | Muhammad Nabil Syahriza | Fasilitas dan filter • Inventaris, uji silang dan dokumentasi |

## Menjalankan LabIF secara lokal

Buka terminal di folder yang berisi `index.html` dan `admin/`. Jalankan server lokal dengan Python 3.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Buka [Beranda](http://127.0.0.1:8000/) atau [Ringkasan admin](http://127.0.0.1:8000/admin/). Di Windows, gunakan `py` jika Python terpasang melalui Python Launcher. Hentikan server dengan Ctrl+C.

## Peta halaman

| Bagian | Situs publik | Dashboard |
| --- | --- | --- |
| A | [Beranda dan jadwal](index.html) | [Ringkasan](admin/index.html) |
| B | [Profil dan tata tertib](tentang.html) | [Laporan peminjaman](admin/laporan.html) |
| C | `kontak.html` · Permintaan peminjaman | `admin/data.html` · Peminjaman |
| D | `fasilitas.html` · Ruang dan alat | `admin/fasilitas.html` · Inventaris |

Beranda, Profil Lab, Ringkasan dan Laporan sudah terhubung. Halaman C dan D menunggu penggabungan melalui pull request masing-masing.

## Memeriksa situs dan dashboard

1. Di Beranda, pilih Selasa untuk melihat keadaan tanpa praktikum. Tekan **Tampilkan semua hari** untuk memulihkan tiga jadwal.
2. Di bagian bawah Beranda, pilih **Dashboard admin**. Dengan data awal, total 9 peminjaman mencakup 2 yang berstatus **Dipinjam**.
3. Buka Profil Lab untuk melihat tata tertib, tabel praktikum, dan video penggunaan filter jadwal.
4. Di Laporan, pilih **Laptop praktikum**. Pada data awal, satu transaksi berstatus Dipinjam dan satu Dikembalikan. Pilih **Semua fasilitas** untuk melihat sembilan transaksi kembali.
5. Setelah halaman Peminjaman terintegrasi, buka halaman itu dan Ringkasan pada dua tab dalam profil peramban yang sama. Gunakan alamat dan port yang sama pada kedua tab. Ubah satu status peminjaman lalu periksa kartu dan daftar terbaru di Ringkasan tanpa memuat ulang.

Lihat [logbook](docs/logbook.md) untuk hasil uji lokal. GitHub Pages masih mengembalikan HTTP 404 saat diperiksa pada 29 Desember 2026. Tautan situs dan video presentasi menyusul setelah publikasi.

## Sumber

Bootstrap 5.3 lokal untuk dashboard, lisensi MIT di admin/vendor/bootstrap-license.txt. Foto ilustrasi dari Unsplash, disimpan sebagai WebP. Ikon dibuat untuk proyek ini. Draf awal disusun dengan bantuan AI. Catat penggunaan dan perubahan aktual dalam laporan.

- [lab](https://images.unsplash.com/photo-1531297484001-80022131f5a1)
- [kode](https://images.unsplash.com/photo-1461749280684-dccba630e2f6)
- [jaringan](https://images.unsplash.com/photo-1558494949-ef010cbdcc31)
- [laptop](https://images.unsplash.com/photo-1496181133206-80ce9b88a853)
- [meja](https://images.unsplash.com/photo-1497366754035-f200968a6e72)
- [layar](https://images.unsplash.com/photo-1517694712202-14dd9538aa97)

Video [panduan jadwal](assets/media/panduan-jadwal.webm) direkam dari Beranda LabIF lokal. Teks panduan tersedia di bawah video pada halaman Profil Lab.

## Versi LabIF

Ilustrasi isometrik studio.webp dibuat menggunakan OpenAI ImageGen. Versi 480 dan 800 piksel berasal dari gambar yang sama. Font [Manrope](https://github.com/google/fonts/tree/main/ofl/manrope) disediakan dalam format WOFF2 dengan SIL Open Font License di assets/OFL.txt. Pilih hari di Beranda untuk menyaring praktikum. Status pemeliharaan dari Inventaris admin dibaca pada halaman Fasilitas dan saat validasi formulir di peramban yang sama. Pengajuan publik hanya simulasi dan tidak mengirim data ke server.
