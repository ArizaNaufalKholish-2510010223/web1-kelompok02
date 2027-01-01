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

[Pembagian halaman](pembagian-commit.md) dan [logbook](logbook.md) mencatat tanggung jawab anggota. Riwayat implementasi awal tersedia di [PR #1](https://github.com/ArizaNaufalKholish-2510010223/web1-kelompok02/pull/1) dan [PR #2](https://github.com/ArizaNaufalKholish-2510010223/web1-kelompok02/pull/2). Bagian 6 laporan memuat jumlah commit per penulis hingga c69cfeb. Refleksi individu masih perlu diisi oleh setiap anggota.

## Penggunaan AI dan sumber

Codex membantu menyesuaikan draf proyek ke tema laboratorium komputer. Contoh permintaan pengguna adalah mengganti tema menjadi tema 2. Pada tahap integrasi, Codex membantu memeriksa konflik logbook, memperbarui Profil dan Laporan, serta menjalankan pengujian. [README](../README.md) mencantumkan sumber aset.

## Pengujian versi publik

### 1 Januari 2027 — Optimasi Beranda dan pengujian ulang

Pengujian menggunakan [versi c69cfeb](https://github.com/ArizaNaufalKholish-2510010223/web1-kelompok02/commit/c69cfeb457666fdd433dcb01f942f8a6f94a02e7) di GitHub Pages. Lighthouse 13.9.1 mengukur tiap halaman tiga kali dalam mode ponsel. Setiap sel uji berisi skor **Performance / Accessibility** dan tautan ke tangkapan layar. Batas modul untuk setiap kategori adalah 80. Median dipakai untuk merangkum tiga percobaan.

| Halaman | Uji 1 | Uji 2 | Uji 3 | Median | Kesimpulan |
| --- | --- | --- | --- | --- | --- |
| [Beranda](https://arizanaufalkholish-2510010223.github.io/web1-kelompok02/) | [99 / 100](uji-ulang/lh-beranda.png) | [94 / 100](uji-ulang/lh-beranda-2.png) | [86 / 100](uji-ulang/lh-beranda-3.png) | 94 / 100 | Kedua median mencapai 80 atau lebih |
| [Ringkasan](https://arizanaufalkholish-2510010223.github.io/web1-kelompok02/admin/) | [82 / 100](uji-ulang/lh-ringkasan.png) | [86 / 100](uji-ulang/lh-ringkasan-2.png) | [87 / 100](uji-ulang/lh-ringkasan-3.png) | 86 / 100 | Kedua median mencapai 80 atau lebih |

Pada 31 Desember, median Performance Beranda adalah 66 dan Ringkasan 84. Setelah [PR #11](https://github.com/ArizaNaufalKholish-2510010223/web1-kelompok02/pull/11), browser memilih gambar utama berdasarkan lebar dan kepadatan layar. Dalam simulasi ponsel, berkas WebP berkurang dari 218.592 menjadi 53.060 byte. Gambar utama mendapat prioritas tinggi. Halaman publik dan dashboard memakai font Manrope dalam format WOFF2.

**Cara membaca hasil.** Waktu mulai Chrome dan beban prosesor berubah antarpercobaan. Lighthouse memberi peringatan tentang kecepatan prosesor pada beberapa pengukuran. Tabel memakai tiga putaran konfirmasi dalam satu sesi Chrome setelah satu putaran pemanasan. Lighthouse membersihkan cache pada setiap navigasi. Profil ponsel dan simulasi jaringan tetap sama. Perbedaan skor tidak dapat dikaitkan seluruhnya dengan perubahan gambar dan font.

| Tahap pada 1 Januari | Performance Beranda | Performance Ringkasan |
| --- | --- | --- |
| Chrome dibuka ulang setiap uji | 63, 60, 68 | 89, 74, 68 |
| Satu sesi Chrome | 63, 90, 96 | 80, 89, 92 |
| Pemanasan sebelum konfirmasi | 65 | 88 |
| Konfirmasi | 99, 94, 86 | 82, 86, 87 |

Pada satu uji diagnostik terpisah, Beranda mendapat 67. Lighthouse tidak mengaitkan tugas terlama dengan berkas tertentu. Seluruh hasil konfirmasi di atas menggunakan pengaturan standar Lighthouse Mobile.

**Pemeriksaan HTML.** Kedua alamat validator W3C mengarah ke [pemberitahuan gangguan layanan](https://status.w3.org/incidents/rldclvrkyfxb). Delapan berkas HTML dari GitHub Pages cocok dengan revisi yang diuji. Nu HTML Checker 26.12.22 memeriksa salinan tersebut di laptop dan mencatat 0 galat dan 0 peringatan. Validasi daring W3C masih perlu dikonfirmasi. Alamat 127.0.0.1 pada tangkapan layar adalah lokasi berkas hasil uji. Alamat halaman yang diperiksa tertera di dalam hasil.

| Halaman publik | Galat / peringatan | Halaman admin | Galat / peringatan |
| --- | --- | --- | --- |
| [Beranda](uji-ulang/nu-beranda.png) | 0 / 0 | [Ringkasan](uji-ulang/nu-ringkasan.png) | 0 / 0 |
| [Profil Lab](uji-ulang/nu-profil.png) | 0 / 0 | [Peminjaman](uji-ulang/nu-peminjaman.png) | 0 / 0 |
| [Fasilitas](uji-ulang/nu-fasilitas.png) | 0 / 0 | [Inventaris](uji-ulang/nu-inventaris.png) | 0 / 0 |
| [Kontak](uji-ulang/nu-kontak.png) | 0 / 0 | [Laporan](uji-ulang/nu-laporan.png) | 0 / 0 |

[Respons layanan W3C](uji-ulang/w3c.png)

[Unduh laporan PDF beserta lampiran D dan E](laporan.pdf)
