# Logbook Kelompok 02

**LabIF — Laboratorium Komputer Prodi Informatika**

Pemrograman Web 1 (TIF1303), kelas 3A

## Minggu ke-1 (29 Desember 2026 – 1 Januari 2027)

Tabel ini merangkum hasil pada tiap bagian proyek berdasarkan pembagian tugas dan perubahan di repositori. Kolom terakhir berisi usulan tindak lanjut.

| Anggota | Yang dikerjakan | Kendala | Rencana minggu depan |
| --- | --- | --- | --- |
| A · Ariza Naufal Kholish | Beranda, filter hari, navigasi ponsel dan kartu Ringkasan. Integrasi delapan halaman dan penerbitan situs di GitHub Pages. | Label tombol menu tidak kembali setelah ditutup. Alamat situs sempat menampilkan 404 karena Pages belum aktif. | Telusuri penyebab skor Beranda yang berubah-ubah dan ulangi uji setelah perbaikan. |
| B · Desti Fatimatuzzahra | Profil Lab, jam layanan WITA, daftar periksa tata tertib dan jadwal per ruang. Laporan dapat membedakan transaksi dan unit serta mengekspor rekap CSV. | Templat logbook berbenturan dengan catatan awal. Jumlah transaksi dan jumlah unit perlu dibedakan pada grafik. | Cocokkan isi CSV dengan tabel dan ulangi validasi saat layanan W3C daring tersedia. |
| C · Muhammad Shaufi | Validasi formulir Kontak, pencarian dan filter Peminjaman, pemeriksaan kode ganda, penambahan, pengembalian dan penghapusan transaksi. | Salinan berkas muncul di folder utama saat pemulihan. Transaksi juga dapat berubah di tab lain ketika kotak konfirmasi masih terbuka. | Uji penolakan jam yang sudah lewat dan permintaan melebihi stok. Catat hasilnya di laporan. |
| D · Muhammad Nabil Syahriza | Pencarian pada Fasilitas, tautan ke Kontak, perhitungan stok dan perubahan status perawatan di Inventaris. | Struktur berkas peminjaman sempat bentrok saat integrasi. Kapasitas kursi perlu dibedakan dari jumlah ruang yang bisa dipinjam. | Uji perubahan stok untuk barang dan ruang pada dua tab, termasuk saat penyimpanan peramban tidak tersedia. |

### Keputusan tim minggu ini

- Katalog mengarahkan pengguna ke Kontak dengan pilihan fasilitas yang sudah terisi. Formulir hanya memeriksa isian. Petugas mencatat transaksi secara terpisah di Peminjaman.
- Stok berkurang saat status menjadi **Dipinjam**. Satu ruang dihitung sebagai satu fasilitas, terlepas dari jumlah kursinya.
- Keempat bagian digabungkan ke `main`. GitHub Pages menerbitkan situs dari folder utama cabang tersebut.

### Riwayat integrasi

| Tanggal | Perubahan dan bukti |
| --- | --- |
| 29 Desember | Struktur proyek, aset, navigasi dan data contoh tersedia pada [commit awal](https://github.com/ArizaNaufalKholish-2510010223/web1-kelompok02/commit/7050177). |
| 30 Desember | Beranda dan Ringkasan [#1](https://github.com/ArizaNaufalKholish-2510010223/web1-kelompok02/pull/1), Profil dan Laporan [#2](https://github.com/ArizaNaufalKholish-2510010223/web1-kelompok02/pull/2), Kontak dan Peminjaman [#3](https://github.com/ArizaNaufalKholish-2510010223/web1-kelompok02/pull/3) serta [#5](https://github.com/ArizaNaufalKholish-2510010223/web1-kelompok02/pull/5), Fasilitas dan Inventaris [#4](https://github.com/ArizaNaufalKholish-2510010223/web1-kelompok02/pull/4). |
| 31 Desember | Validasi dan transaksi [#6](https://github.com/ArizaNaufalKholish-2510010223/web1-kelompok02/pull/6), stok dan katalog [#7](https://github.com/ArizaNaufalKholish-2510010223/web1-kelompok02/pull/7), jadwal dan rekap [#8](https://github.com/ArizaNaufalKholish-2510010223/web1-kelompok02/pull/8). [Versi yang diuji](https://github.com/ArizaNaufalKholish-2510010223/web1-kelompok02/commit/916d993febe304ed387a60ec9ec71eaf8db3d8a4) tersedia di [GitHub Pages](https://arizanaufalkholish-2510010223.github.io/web1-kelompok02/). |

### 29 Desember 2026 — Beranda dan Ringkasan

Pengujian lokal dengan Playwright pada 29 Desember 2026 menggunakan data contoh. Lebar layar yang diuji meliputi 360, 390, 768, 1024, dan 1366 piksel.

| Skenario | Langkah | Hasil aktual |
| --- | --- | --- |
| Navigasi ponsel | Buka menu pada lebar 390 piksel, tekan Tab lalu Escape. Ulangi dengan memilih Jadwal. | Menu tertutup dan label tombol kembali menjadi “Buka menu navigasi”. Escape mengembalikan fokus ke tombol. Saat menu sudah tertutup, fokus tetap di filter. |
| Filter jadwal | Pilih setiap hari kerja, lalu tekan Tampilkan semua hari. | Senin, Rabu, dan Jumat menampilkan satu praktikum per hari. Selasa dan Kamis menampilkan pesan kosong. Reset memulihkan tiga praktikum dan fokus ke pilihan hari. |
| Ringkasan | Buka dashboard dengan data awal. Bandingkan jumlah tiap status dengan total. | Dari 9 peminjaman, 3 menunggu, 2 disetujui, 2 dipinjam, dan 2 dikembalikan. Daftar terbaru memuat 4 entri. |
| Perubahan antartab | Buka dua tab Ringkasan. Simulasikan perubahan penyimpanan lokal di tab kedua dengan satu peminjaman aktif, daftar kosong, lalu JSON rusak. | Tanpa memuat ulang, tab pertama menampilkan 1 peminjaman aktif, lalu 0 dengan pesan kosong. Data rusak atau kunci yang dihapus memulihkan 9 data contoh. |

### 30 Desember 2026 — Integrasi Profil dan Laporan

Konflik templat logbook dengan catatan minggu pertama diselesaikan saat menggabungkan main ke cabang Profil dan Laporan. Perbaikan integrasi disimpan terpisah dari unggahan awal Desti.

| Halaman | Pengujian | Hasil |
| --- | --- | --- |
| Profil Lab | Buka menu dengan keyboard, putar panduan, periksa tiga baris jadwal dan tautan ke Beranda. | Menu dapat ditutup dengan Escape, video berjalan, dan jadwal sesuai Beranda. |
| Laporan | Pilih Laptop praktikum, pulihkan semua fasilitas, lalu simulasikan data kosong melalui tab kedua. | Jumlah berubah dari 2 ke 9 lalu 0. Pesan kosong muncul dan filter kembali aktif saat data tersedia. |
| Kedua halaman | Uji pada 375, 768, dan 1280 piksel dengan Playwright serta validasi HTML lokal. | Tidak ada gulir horizontal, error console, atau error validasi HTML. |

### 31 Desember 2026 — Pengujian setelah penggabungan

Sebelum publikasi, 56 pemeriksaan lokal berhasil. Setelah situs aktif, 63 pemeriksaan otomatis di Chrome pada GitHub Pages berhasil tanpa kesalahan konsol. Pengujian menggunakan data fiktif.

| Skenario | Langkah | Hasil aktual |
| --- | --- | --- |
| Tampilan dan navigasi | Buka empat halaman publik dan empat halaman admin pada lebar 375, 768 dan 1280 piksel. | Semua halaman dapat dibuka. Tidak ada halaman yang melebar melebihi layar. Menu ponsel dan panel samping admin dapat ditutup dengan Escape. |
| Profil dan Kontak | Putar video, centang satu aturan, pilih Lab Jaringan, cari laptop di Fasilitas dan buka formulir. | Video berjalan, penghitung menunjukkan 1 dari 4 dan jadwal menampilkan Jaringan Komputer. Laptop praktikum terpilih di Kontak. Formulir kosong menandai kolom nama. |
| Pencarian dan kode ganda | Cari laptop dengan status Dipinjam. Hapus filter, lalu masukkan kode PJM-001 untuk transaksi baru. | Hasil pencarian hanya PJM-009. Kode PJM-001 ditolak dan formulir tetap terbuka. |
| Peminjaman dan stok | Gunakan PJM-010 untuk meminjam dua laptop. Periksa tab Inventaris, lalu hapus transaksi uji melalui konfirmasi. | Jumlah transaksi berubah dari 9 menjadi 10, lalu kembali ke 9. Stok tersedia berubah dari 9 menjadi 7, lalu kembali ke 9 tanpa memuat ulang halaman. |
| Laporan dan perawatan | Pilih rekap unit laptop, tambahkan dua unit pada transaksi uji dan periksa status perawatan Lab Pemrograman. | Rekap berubah dari 5 menjadi 7 unit. Saat lab dirawat, tautan pengajuan disembunyikan dan peringatan muncul di Kontak. Setelah perawatan selesai, tautan kembali tersedia. |

Saat penggabungan, GitHub belum menampilkan ulasan anggota lain pada PR #6, #7 dan #8.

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
