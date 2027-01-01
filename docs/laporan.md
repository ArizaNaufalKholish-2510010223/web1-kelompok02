# Laporan pengujian LabIF, Kelompok 02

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

Pengujian antartab menggunakan perubahan penyimpanan peramban yang disimulasikan. Setelah integrasi, pengujian di GitHub Pages menunjukkan bahwa kode ganda ditolak. Peminjaman dua unit laptop mengubah stok dari sembilan menjadi tujuh unit. Penghapusan transaksi tersebut mengembalikan stok ke sembilan.

## Pembagian kerja dan refleksi

[Pembagian halaman](pembagian-commit.md) dan [logbook](logbook.md) mencatat tanggung jawab anggota. Riwayat implementasi awal tersedia di [PR #1](https://github.com/ArizaNaufalKholish-2510010223/web1-kelompok02/pull/1) dan [PR #2](https://github.com/ArizaNaufalKholish-2510010223/web1-kelompok02/pull/2). Bagian 6 laporan memuat jumlah commit per penulis hingga d390f4f. Refleksi individu masih perlu diisi oleh setiap anggota.

## Penggunaan AI dan sumber

Codex membantu menyesuaikan draf proyek ke tema laboratorium komputer. Contoh permintaan pengguna adalah mengganti tema menjadi tema 2. Pada tahap integrasi, Codex membantu memeriksa konflik logbook, memperbarui Profil dan Laporan, serta menjalankan pengujian. [README](../README.md) mencantumkan sumber aset.

## Pengujian versi publik

### 31 Desember 2026 — Lighthouse Mobile dan pemeriksaan HTML

Pengujian menggunakan [versi d390f4f](https://github.com/ArizaNaufalKholish-2510010223/web1-kelompok02/commit/d390f4f60dd4235a20c3d5515672d5e301c76c50) di GitHub Pages. Lighthouse 13.9.1 mengukur tiap halaman tiga kali dalam mode ponsel. Setiap sel uji berisi skor **Performance / Accessibility** dan tautan ke tangkapan layar. Batas modul untuk setiap kategori adalah 80. Median dipakai untuk merangkum tiga percobaan.

| Halaman | Uji 1 | Uji 2 | Uji 3 | Median | Kesimpulan |
| --- | --- | --- | --- | --- | --- |
| [Beranda](https://arizanaufalkholish-2510010223.github.io/web1-kelompok02/) | [64 / 100](uji-pages/lh-beranda.png) | [83 / 100](uji-pages/lh-beranda-2.png) | [66 / 100](uji-pages/lh-beranda-3.png) | 66 / 100 | Performance di bawah 80 |
| [Ringkasan](https://arizanaufalkholish-2510010223.github.io/web1-kelompok02/admin/) | [91 / 100](uji-pages/lh-ringkasan.png) | [70 / 100](uji-pages/lh-ringkasan-2.png) | [84 / 100](uji-pages/lh-ringkasan-3.png) | 84 / 100 | Kedua median mencapai 80 atau lebih |

Lighthouse memberi peringatan tentang kecepatan prosesor. Pada Beranda, waktu total pemblokiran (Total Blocking Time) sekitar 4.760 ms, 460 ms, dan 4.680 ms. Hasil pertama dan ketiga perlu ditelusuri sebelum pengukuran ulang. Kedua halaman memperoleh Accessibility 100 pada seluruh percobaan.

**Pemeriksaan HTML.** Layanan validator.w3.org tidak memberikan hasil validasi saat diakses. HTML delapan halaman diunduh dari GitHub Pages dan dicocokkan dengan revisi yang diuji. Nu HTML Checker 26.12.22 dijalankan secara lokal pada salinan tersebut. Seluruh halaman menghasilkan 0 galat dan 0 peringatan. Hasil layanan W3C daring belum terkonfirmasi. Alamat 127.0.0.1 di bilah peramban pada lampiran membuka berkas hasil uji. Alamat halaman yang diuji tercantum di dalam hasil.

| Halaman publik | Galat / peringatan | Halaman admin | Galat / peringatan |
| --- | --- | --- | --- |
| [Beranda](uji-pages/nu-beranda.png) | 0 / 0 | [Ringkasan](uji-pages/nu-ringkasan.png) | 0 / 0 |
| [Profil Lab](uji-pages/nu-profil.png) | 0 / 0 | [Peminjaman](uji-pages/nu-peminjaman.png) | 0 / 0 |
| [Fasilitas](uji-pages/nu-fasilitas.png) | 0 / 0 | [Inventaris](uji-pages/nu-inventaris.png) | 0 / 0 |
| [Kontak](uji-pages/nu-kontak.png) | 0 / 0 | [Laporan](uji-pages/nu-laporan.png) | 0 / 0 |

[Unduh laporan PDF beserta lampiran D dan E](laporan.pdf)
