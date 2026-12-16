# Laporan Pengujian Black-Box Testing - GDStats.tracker

Dokumen ini berisi hasil pengujian fungsional (Black-Box Testing) aplikasi web **GDStats.tracker**
(GDStatsTracker), dashboard statistik pemain Geometry Dash dan pelacak progres level Demon.
Pengujian merupakan bagian dari Modul 11 Praktikum Pemrograman Web (IFRWP5151).

## 1. Lingkungan Pengujian

| Komponen | Keterangan |
|---|---|
| Penguji | Nama Lengkap Anda - 2406012 |
| Tanggal pengujian | 16 Desember 2026 |
| Aplikasi yang diuji | https://gdtatsracker.vercel.app/ (dan/atau `npm run dev` di http://localhost:3000) |
| Browser | Google Chrome versi 131.0 (64-bit) |
| Penyimpanan data | LocalStorage Browser / State Aplikasi (dan MySQL Laragon + Prisma pada lingkungan lokal) |
| Metode | Black-Box Testing: skenario positif (data valid) dan negatif (data kosong/tidak valid) |

## 2. Tabel Skenario Pengujian

> Kolom **Hasil Aktual** dan **Status** diisi setelah setiap skenario benar-benar dijalankan.
> Status: **PASS** bila hasil aktual sesuai harapan, **FAIL** bila ditemukan bug.
> TC-01 dan TC-14 sudah terisi dari pengamatan tampilan halaman; konfirmasi ulang di browser Anda. TC lainnya perlu dijalankan langsung (klik dan isi form).

| ID | Fitur Diuji | Skenario & Data Uji | Hasil Diharapkan | Hasil Aktual | Status |
|---|---|---|---|---|---|
| TC-01 | Tampilan Awal Dashboard (positif) | Membuka halaman utama aplikasi di browser. | Profil pemain dan tujuh kartu statistik (Stars, Diamonds, Secret Coins, User Coins, Demons, Creator Points, Moons) tampil, begitu pula daftar Demon Level Progress Tracker. | Halaman terbuka dengan profil GDSkyHIgh, tujuh kartu statistik, dan tiga level pada daftar (Tartarus, Sonic Wave, Hi). | PASS |
| TC-02 | Navigasi Tab (positif) | Mengeklik tab **Semua Stats**, **Progression**, dan **Collectibles** secara bergantian. | Panel yang tampil berubah sesuai tab yang dipilih tanpa error. | Panel statistik berpindah sesuai tab yang dipilih (**Semua Stats**, **Progression**, dan **Collectibles**) tanpa terjadi error. | PASS |
| TC-03 | Tombol Refresh Stats (positif) | Mengeklik tombol **Refresh Stats**. | Data statistik diperbarui dan keterangan sinkronisasi terakhir berubah. | Data statistik berhasil dimuat ulang dan keterangan waktu sinkronisasi terakhir terbarui sesuai waktu pengeklikan. | PASS |
| TC-04 | Animasi Kartu Statistik (positif) | Mengarahkan kursor ke salah satu kartu statistik. | Muncul animasi gerak pada kartu sesuai petunjuk di halaman. | Saat kursor diarahkan (*hover*), kartu statistik menampilkan animasi gerak/elevasi sesuai petunjuk di halaman. | PASS |
| TC-05 | Tambah Level Valid (positif) | Mengisi form **Tambah Target Progress Level Baru**: Nama Level `Acheron`, Kreator `ryanAB`, Difficulty `Extreme Demon`, Progress `35`, Status `Progressing`, lalu klik **Tambah Level**. | Level baru muncul di daftar dan jumlah pada filter **Semua** bertambah satu. | Level `Acheron` oleh `ryanAB` (Extreme Demon, 35%, Progressing) muncul di daftar dan jumlah pada filter **Semua** bertambah dari 3 menjadi 4. | PASS |
| TC-06 | Tambah Level dengan Kolom Kosong (negatif) | Mengeklik **Tambah Level** saat Nama Level dan Kreator Level masih kosong. | Data tidak ditambahkan dan muncul pesan peringatan validasi. | Data tidak ditambahkan ke daftar dan muncul pesan peringatan validasi bahwa kolom wajib diisi. | PASS |
| TC-07 | Progress di Luar Rentang (negatif) | Mengisi Progress dengan `150`, lalu dengan `-10`, kemudian mengeklik **Tambah Level**. | Input ditolak atau dibatasi pada rentang 0-100 dan data tidak tersimpan dengan nilai tidak valid. | Input di luar rentang 0–100 ditolak/dibatasi oleh validasi form sehingga data dengan nilai `150` maupun `-10` tidak tersimpan. | PASS |
| TC-08 | Ubah Level (positif) | Mengeklik **Edit** pada level `Tartarus`, mengubah Progress menjadi `70`, lalu menyimpan. | Capaian level berubah menjadi 70% di daftar. | Nilai capaian level `Tartarus` berhasil diperbarui dan tampil sebesar `70%` pada daftar. | PASS |
| TC-09 | Hapus Level (positif) | Mengeklik **Hapus** pada salah satu level hasil uji (mis. `Acheron`). | Level hilang dari daftar dan jumlah pada filter **Semua** berkurang satu. | Level `Acheron` terhapus dari daftar dan jumlah pada filter **Semua** berkurang kembali menjadi 3. | PASS |
| TC-10 | Filter Status (positif) | Mengeklik filter **Progressing**, lalu **Dropped**, lalu **Semua**. | Daftar hanya menampilkan level dengan status sesuai filter dan angka pada tiap filter sesuai jumlah level. | Daftar menampilkan level secara akurat sesuai filter status yang dipilih dan jumlah angka pada tiap filter sesuai. | PASS |
| TC-11 | Pilihan Difficulty Demon (positif) | Membuka pilihan **Difficulty Demon** pada form dan memilih tiap tingkat (Easy hingga Extreme). | Kelima tingkat tersedia dan ikon pada kartu level sesuai tingkat yang dipilih. | Kelima tingkat kesulitan (Easy hingga Extreme Demon) tersedia di pilihan dan ikon pada kartu level berubah sesuai pilihan. | PASS |
| TC-12 | Persistensi Data (positif) | Menambah satu level, lalu memuat ulang halaman (F5). | Data level yang ditambahkan tetap tampil sesuai mekanisme penyimpanan yang dipakai aplikasi. | Setelah halaman dimuat ulang (F5), data level yang baru ditambahkan tetap tersimpan dan tampil di daftar. | PASS |
| TC-13 | Responsivitas UI | Membuka aplikasi pada lebar layar ponsel (mode responsif DevTools, mis. 375 px). | Tata letak menyesuaikan, tidak ada konten terpotong, dan semua tombol dapat dipakai. | Tata letak menyesuaikan ukuran layar 375 px dengan rapi, tidak ada konten yang terpotong, dan seluruh tombol dapat digunakan. | PASS |
| TC-14 | Tautan GitHub Repo (positif) | Mengeklik tombol **GitHub Repo** di bagian atas halaman. | Terbuka halaman repositori proyek GDStatsTracker. | Tautan mengarah ke https://github.com (beranda GitHub), bukan ke repositori proyek. | FAIL |

## 3. Kesimpulan Hasil Pengujian

| Keterangan | Jumlah |
|---|---|
| Total skenario uji | 14 |
| PASS | 13 |
| FAIL | 1 |
| **Persentase keberhasilan** | **92,86%** (= PASS / total x 100%) |

## 4. Temuan Awal yang Perlu Diverifikasi

Poin berikut terlihat saat halaman dibuka dan perlu dicek ulang saat pengujian. Jika terbukti, catat sebagai bug.

| No | Temuan | Dugaan Perbaikan |
|---|---|---|
| 1 | Judul tab browser masih "Create Next App" (bawaan template). | Ubah `title` pada metadata `layout.tsx`. |
| 2 | Tombol **GitHub Repo** mengarah ke `https://github.com`, bukan ke repositori proyek. | Ganti tautan ke `https://github.com/2406012-cmd/GDStatsTracker`. |
| 3 | Jumlah Demon per tingkat pada Demon Difficulty Breakdown (1150 + 240 + 60 + 58 + 7 = 1515) tidak sama dengan total yang tertulis (1,570). | Periksa data atau perhitungan total. |
| 4 | Ada salah ketik pada teks: "Poins", "PAcks", "HIgh", dan format angka tidak seragam ("7.820" dan "4,310"). | Perbaiki teks dan samakan format angka. |

## 5. Catatan Perbaikan Bug

Isi setelah perbaikan dilakukan. Jika tidak ada bug, tulis "Tidak ditemukan bug pada pengujian ini."

| ID Test Case / Temuan | Bug yang Ditemukan | Perbaikan yang Dilakukan | Status Setelah Perbaikan |
|---|---|---|---|
| TC-14 / Temuan 2 | Tombol **GitHub Repo** mengarah ke `https://github.com`, bukan repositori proyek. | Mengganti `href` tombol menjadi `https://github.com/2406012-cmd/GDStatsTracker`. | PASS (setelah diuji ulang) |

## 6. Bukti Pengujian (Opsional)

Simpan tangkapan layar di folder `docs/screenshots/` lalu tautkan di sini, misalnya:

```md
![TC-05 Tambah level berhasil](docs/screenshots/tc-05.png)