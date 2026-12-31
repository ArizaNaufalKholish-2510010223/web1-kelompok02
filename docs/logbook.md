# Logbook Kelompok 02

**LabIF — Laboratorium Komputer Prodi Informatika**

Pemrograman Web 1 (TIF1303), kelas 3A

## Minggu ke-1 (29–31 Desember 2026)

Tabel ini merangkum hasil pada tiap bagian proyek berdasarkan pembagian tugas dan perubahan di repositori. Kolom terakhir berisi usulan tindak lanjut.

| Anggota | Yang dikerjakan | Kendala | Rencana minggu depan |
| --- | --- | --- | --- |
| A · Ariza Naufal Kholish | Beranda, filter hari, navigasi ponsel dan kartu Ringkasan. Integrasi delapan halaman dan penerbitan situs di GitHub Pages. | Label tombol menu tidak kembali setelah ditutup. Alamat situs sempat menampilkan 404 karena Pages belum aktif. | Periksa Beranda dan Ringkasan dengan Lighthouse Mobile, lalu cantumkan bukti dan tautan video di dokumen pengumpulan. |
| B · Desti Fatimatuzzahra | Profil Lab, jam layanan WITA, daftar periksa tata tertib dan jadwal per ruang. Laporan dapat membedakan transaksi dan unit serta mengekspor rekap CSV. | Templat logbook berbenturan dengan catatan awal. Jumlah transaksi dan jumlah unit perlu dibedakan pada grafik. | Cocokkan isi CSV dengan tabel, lalu periksa HTML versi publik melalui W3C Validator. |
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

Hasil Lighthouse dan W3C untuk situs publik belum tercatat. Saat penggabungan, GitHub belum menampilkan ulasan anggota lain pada PR #6, #7 dan #8.
