# GDStats.tracker

Aplikasi web dashboard untuk memantau statistik pemain **Geometry Dash** dan mencatat progres level Demon
yang sedang dikerjakan. Dikembangkan sebagai luaran Praktikum Pemrograman Web (IFRWP5151).

**Live Deployment:** https://gdtatsracker.vercel.app/

## 1. Fitur Utama Aplikasi

- **Player Statistics Overview:** tujuh kartu statistik pemain (Stars, Diamonds, Secret Coins, User Coins, Demons, Creator Points, Moons) dengan animasi saat kursor diarahkan ke kartu.
- **Navigasi tab:** Semua Stats, Progression, dan Collectibles.
- **Demon Level Progress Tracker (CRUD):** menambah, mengubah, dan menghapus level Demon yang dikerjakan, lengkap dengan nama level, kreator, tingkat kesulitan (Easy sampai Extreme Demon), persentase progres, dan status (Progressing/Dropped).
- **Filter status level:** Semua, Progressing, dan Dropped.
- **Demon Difficulty Breakdown:** distribusi Demon yang telah diselesaikan per tingkat kesulitan.
- **Notable Completions:** daftar penyelesaian level penting.
- **Refresh Stats:** memperbarui data statistik.
- Antarmuka responsif.

## 2. Teknologi yang Digunakan (Tech Stack)

> Sesuaikan dengan teknologi yang benar-benar dipakai di proyek.

- **Framework:** Next.js (App Router), React, TypeScript
- **Styling & UI:** [ISI: mis. Tailwind CSS, shadcn/ui, Lucide React]
- **Database & ORM:** [ISI: mis. MySQL (Laragon) dengan Prisma ORM, atau kosongkan bila tidak dipakai]
- **Deployment:** Vercel

## 3. Panduan Instalasi Lokal

Prasyarat: Node.js dan Git (serta Laragon/MySQL bila aplikasi memakai database).

1. Clone repositori:
   ```bash
   git clone https://github.com/2406012-cmd/GDStatsTracker.git
   cd GDStatsTracker
   ```
2. Instal dependensi:
   ```bash
   npm install
   ```
3. Salin `.env.example` menjadi `.env` dan sesuaikan isinya (langkah ini hanya diperlukan jika proyek memakai variabel lingkungan):
   ```bash
   cp .env.example .env
   ```
   ```env
   DATABASE_URL="mysql://root:@127.0.0.1:3306/nama_database"
   ```
4. [ISI: jika memakai Prisma, jalankan `npx prisma db push` untuk membuat tabel. Hapus langkah ini bila tidak dipakai.]
5. Jalankan server pengembangan:
   ```bash
   npm run dev
   ```
6. Buka http://localhost:3000 di browser.

## 4. Dokumentasi Tambahan

- Laporan pengujian Black-Box: [TESTING.md](TESTING.md)
- [ISI: tautan user manual di folder `docs/`, bila ada]

## 5. Batasan Sistem (System Limitations)

- Belum ada autentikasi pengguna (login/registrasi); aplikasi menampilkan satu profil pemain (GDSkyHIgh).
- [ISI: asal data statistik, mis. data contoh yang ditulis di kode atau terhubung ke API. Tulis sesuai kondisi sebenarnya.]
- Pelacakan progres hanya mencakup level Demon (Easy sampai Extreme Demon); level non-Demon belum didukung.