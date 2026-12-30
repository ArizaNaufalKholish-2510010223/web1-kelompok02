# Logbook Kelompok 02

## Minggu ke-1 (29 Desember 2026)

| Anggota | Yang dikerjakan | Kendala | Rencana minggu depan |
| --- | --- | --- | --- |
| A · Ariza Naufal Kholish | Perbaikan navigasi ponsel, filter jadwal, kartu peminjaman aktif, dan pembaruan Ringkasan antartab. | Label menu sebelumnya masih berbunyi “Tutup menu navigasi” setelah menu ditutup. Halaman Peminjaman belum terintegrasi di cabang ini. | Uji kembali Ringkasan dari halaman Peminjaman setelah integrasi. Periksa navigasi dan tautan situs dari ponsel. |
| B · Desti Fatimatuzzahra | Mengunggah Profil dan tata tertib, Laporan admin, skrip rekap, serta draf dokumentasi pada branch yang ditinjau di [PR #2](https://github.com/ArizaNaufalKholish-2510010223/web1-kelompok02/pull/2). | Templat logbook berbenturan dengan catatan minggu pertama di main. | Perlu konfirmasi anggota B. |
| C · Muhammad Shaufi | | | |
| D · Muhammad Nabil Syahriza | | | |

Keputusan tim minggu ini belum dicatat.

### Hasil uji bagian A

Pengujian lokal dengan Playwright pada 29 Desember 2026 menggunakan data contoh. Lebar layar yang diuji meliputi 360, 390, 768, 1024, dan 1366 piksel.

| Skenario | Langkah | Hasil aktual |
| --- | --- | --- |
| Navigasi ponsel | Buka menu pada lebar 390 piksel, tekan Tab lalu Escape. Ulangi dengan memilih Jadwal. | Menu tertutup dan label tombol kembali menjadi “Buka menu navigasi”. Escape mengembalikan fokus ke tombol. Saat menu sudah tertutup, fokus tetap di filter. |
| Filter jadwal | Pilih setiap hari kerja, lalu tekan Tampilkan semua hari. | Senin, Rabu, dan Jumat menampilkan satu praktikum per hari. Selasa dan Kamis menampilkan pesan kosong. Reset memulihkan tiga praktikum dan fokus ke pilihan hari. |
| Ringkasan | Buka dashboard dengan data awal. Bandingkan jumlah tiap status dengan total. | Dari 9 peminjaman, 3 menunggu, 2 disetujui, 2 dipinjam, dan 2 dikembalikan. Daftar terbaru memuat 4 entri. |
| Perubahan antartab | Buka dua tab Ringkasan. Simulasikan perubahan penyimpanan lokal di tab kedua dengan satu peminjaman aktif, daftar kosong, lalu JSON rusak. | Tanpa memuat ulang, tab pertama menampilkan 1 peminjaman aktif, lalu 0 dengan pesan kosong. Data rusak atau kunci yang dihapus memulihkan 9 data contoh. |

### Uji integrasi Profil dan Laporan · 30 Desember 2026

Konflik templat logbook dengan catatan minggu pertama diselesaikan saat menggabungkan main ke cabang Profil dan Laporan. Perbaikan integrasi disimpan terpisah dari unggahan awal Desti.

| Halaman | Pengujian | Hasil |
| --- | --- | --- |
| Profil Lab | Buka menu dengan keyboard, putar panduan, periksa tiga baris jadwal dan tautan ke Beranda. | Menu dapat ditutup dengan Escape, video berjalan, dan jadwal sesuai Beranda. |
| Laporan | Pilih Laptop praktikum, pulihkan semua fasilitas, lalu simulasikan data kosong melalui tab kedua. | Jumlah berubah dari 2 ke 9 lalu 0. Pesan kosong muncul dan filter kembali aktif saat data tersedia. |
| Kedua halaman | Uji pada 375, 768, dan 1280 piksel dengan Playwright serta validasi HTML lokal. | Tidak ada gulir horizontal, error console, atau error validasi HTML. |
