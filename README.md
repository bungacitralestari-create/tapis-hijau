# Tapis Hijau — DLH Kota Bandar Lampung

> **Tagline**: *"Lapor, Tangani, Lestarikan."*  
> Platform Pemantauan Kebersihan Kota & Ekonomi Sirkular Berbasis Geospasial untuk Dinas Lingkungan Hidup (DLH) Kota Bandar Lampung.

---

## 🌿 Tentang Proyek

**Tapis Hijau** mengintegrasikan penanganan sampah kota secara digital dari hulu ke hilir:
1. **Warga**: Melaporkan tumpukan sampah liar dan kerusakan lingkungan dengan koordinat peta Leaflet & foto bukti, melacak proses penanganan secara transparan, menabung sampah terpilah di Bank Sampah Digital, dan mengumpulkan Poin Tapis dari kuis edukasi.
2. **Petugas Lapangan (TRC DLH)**: Menerima surat perintah tugas harian, memperbarui status penanganan dengan bukti foto *sebelum (before)* dan *sesudah (after)*.
3. **Admin DLH & Pengelola Bank Sampah**: Verifikasi antrean laporan masuk, penugasan armada dan petugas, pencatatan timbangan setoran sampah nasabah, dan manajemen fasilitas kota.
4. **Kepala Dinas**: Dashboard analitik eksekutif dengan 4 visualisasi Recharts, pemetaan heatmap titik rawan, serta Indeks Skor Kebersihan Kecamatan.

---

## 🎨 Design System & Visual Identity

Dibangun dengan prinsip **Civic Operational Dashboard** sesuai panduan `skill-desain-tapis-hijau.md`:
- **Warna Utama**: Hijau Konservasi DLH (`#005C55`, `#0F766E`)
- **Aksen Budaya Lampung**: Ornamen Kain Tapis Emas (`#734700`, `#FFB95F`)
- **Background & Card**: Bersih, sejuk, dan lega (`#FAF8FF`, `#FFFFFF`, radius 12–16px)
- **Tipografi**: Inter (Google Fonts)
- **Ikonografi**: Material Symbols / Lucide Icons

---

## 🛠️ Tech Stack

### Frontend (`/client`)
- **Framework**: React 18 (Vite)
- **Styling**: Tailwind CSS 3+
- **Peta Geospasial (GIS)**: Leaflet & React-Leaflet
- **Visualisasi Data**: Recharts
- **Ikon**: Lucide React

### Backend (`/server`)
- **Runtime**: Node.js & Express.js (REST API)
- **Autentikasi**: JSON Web Token (JWT) & Role Middleware
- **Upload File**: Multer
- **Database**: PostgreSQL (DDL skema 15 tabel tersedia di `server/schema.sql`)

---

## 🚀 Panduan Menjalankan Aplikasi

### 1. Menjalankan Backend API
```bash
cd server
npm install
npm start
```
*Backend API akan berjalan di: `http://localhost:5000`*

### 2. Menjalankan Frontend Web
Buka terminal baru:
```bash
cd client
npm install
npm run dev
```
*Aplikasi web akan dapat diakses di: `http://localhost:5173`*

---

## 👥 Akun Demo Siap Pakai (4 Role Pengguna)

Sistem telah dilengkapi fitur **1-Click Role Switcher** di bagian atas navbar untuk mempermudah pengujian & demonstrasi:

| Role | Akun Email | Nama Pengguna | Tugas & Hak Akses Utama |
|---|---|---|---|
| **Admin DLH** | `admin@tapishijau.go.id` | Siti Rahma | Verifikasi laporan, tugaskan regu, kelola bank sampah |
| **Petugas Lapangan** | `petugas@tapishijau.go.id` | Budi Santoso (TRC 01) | Terima tugas, upload foto sebelum & sesudah |
| **Warga** | `warga@tapishijau.go.id` | Ahmad Fauzi | Buat laporan, pantau timeline, tabungan sampah, kuis |
| **Kepala Dinas** | `kadis@tapishijau.go.id` | Ir. H. Hendra Wijaya | Analitik eksekutif 4 chart, Skor Kebersihan Kecamatan |

---

## 🗄️ Database PostgreSQL (15 Tabel)

1. `roles` — Master role (Warga, Petugas, Admin, Kadis)
2. `users` — Data akun, kontak, kecamatan, poin
3. `kecamatan` — 8 kecamatan Kota Bandar Lampung & skor kebersihan
4. `kategori_laporan` — Kategori sampah & kerusakan lingkungan
5. `jenis_sampah` — Katalog harga dan poin per kg
6. `laporan` — Data tiket aduan (kode `TH-YYMM-XXXX`, GPS, foto, status)
7. `penugasan` — Riwayat penugasan ke petugas dan tenggat
8. `status_log` — Log audit trail perubahan status tiket
9. `bukti_penanganan` — Foto sebelum vs. sesudah pembersihan
10. `lokasi_fasilitas` — Koordinat TPS 3R, Bank Sampah, dan RTH
11. `nasabah` — Buku rekening bank sampah warga
12. `setoran` — Transaksi timbangan sampah nasabah
13. `konten_edukasi` — Artikel literasi lingkungan
14. `kuis` — Soal kuis edukasi berhadiah Poin Tapis
15. `notifikasi` — Notifikasi real-time antar pengguna

