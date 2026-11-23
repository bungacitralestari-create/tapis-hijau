# PRD Final: Tapis Hijau

Tapis Hijau: Platform Kota Bersih dan Lestari untuk Lampung

Tagline: “Lapor, Tangani, Lestarikan.”

Dokumen ini adalah hasil penggabungan PRD 1 (SigerHijau) dan PRD 2 (Tapis Bersih) menjadi satu konsep yang paling kuat untuk dipresentasikan dan realistis dibuat tim mahasiswa. Bagian akhir berisi rencana timeline 8 minggu dan struktur Trello.

## 1. Keputusan Penggabungan

Fondasi: Tapis Bersih. Alasannya: masalah sampah konkret, alur lapor sampai selesai mudah didemokan, dan hasilnya terukur lewat KPI.

Yang sengaja tidak dibawa ke MVP: aksi komunitas, lencana, input sensor kualitas udara, penukaran poin nyata (cukup mockup).

## 2. Konsep Singkat

Tapis Hijau adalah aplikasi web responsif. Warga melaporkan sampah atau masalah lingkungan di peta, admin memverifikasi dan menugaskan petugas, petugas menangani dengan bukti foto, dan warga memantau sampai selesai. Warga juga bisa menabung sampah terpilah di bank sampah digital dan belajar lewat edukasi. Pimpinan melihat peta titik rawan, statistik kinerja, dan skor kebersihan per kecamatan.

Nama: “Tapis” adalah kain khas Lampung yang dirajut dari banyak benang (warga, petugas, bank sampah), “Hijau” melambangkan lingkungan.

## 3. Masalah, Tujuan, dan Target Pengguna

Masalah: laporan warga tidak terpusat dan tidak terlacak; penugasan petugas manual; titik rawan tidak terpetakan; bank sampah masih dicatat manual; literasi pilah sampah rendah.

Tujuan:

Laporan selesai dilacak sampai tuntas (target selesai ≥ 85%).

Titik sampah dan masalah lingkungan terpetakan.

Kinerja penanganan terukur (waktu respon dan selesai).

Warga terlibat lewat bank sampah dan edukasi.

Pengguna dan role:

Catatan: pada MVP, role Pengelola Bank Sampah digabung ke Admin agar pengerjaan lebih ringan. Pisahkan di fase 2.

## 4. Daftar Fitur

## 5. Alur Utama: Dari Laporan Sampai Ditangani

Warga login, tekan Lapor.

Pilih kategori (Sampah / Lingkungan Lainnya), ambil foto, pilih volume, geser pin lokasi, kirim.

Status Menunggu Verifikasi, kode TH-2611-0001 dibuat, admin menerima notifikasi.

Admin memeriksa foto dan lokasi: Terverifikasi atau Ditolak (dengan alasan).

Admin menekan Tugaskan, memilih petugas dan tenggat: status Ditugaskan.

Petugas membuka tugas, tekan Mulai (status Dalam Penanganan), unggah foto sebelum.

Petugas unggah foto sesudah, tekan Selesai (atau Kendala dengan catatan).

Admin menutup laporan: status Selesai.

Warga mendapat notifikasi dan melihat foto sebelum dan sesudah.

Data masuk ke statistik, heatmap, dan skor kecamatan.

Alur bank sampah: warga setor sampah terpilah, admin mencatat jenis dan berat, sistem menghitung nilai dan poin, warga melihat saldo.

## 6. Status Laporan

Menunggu Verifikasi, Terverifikasi, Ditugaskan, Dalam Penanganan, Kendala, Selesai, Ditolak. Warna: abu, biru, ungu, kuning, oranye, hijau, merah.

## 7. Struktur Halaman

Publik: Beranda, Peta, Edukasi, Login/Registrasi.

Warga: Lapor, Laporan Saya, Detail dan Timeline, Tabungan Sampah, Kuis, Profil, Notifikasi.

Petugas: Tugas Hari Ini, Detail Tugas, Riwayat.

Admin: Dashboard, Antrean Laporan, Penugasan, Peta Operasional, Bank Sampah (nasabah, setoran, harga), Kelola Pengguna, Kelola Edukasi.

Kepala Dinas: Dashboard Eksekutif.

## 8. Database Final (PostgreSQL)

Relasi inti: roles 1:N users; users 1:N laporan; laporan 1:N penugasan dan status_log; penugasan 1:N bukti_penanganan; users 1:1 nasabah; nasabah 1:N setoran; jenis_sampah 1:N setoran dan laporan; kecamatan 1:N laporan dan lokasi_fasilitas; konten_edukasi 1:N kuis.

## 9. Peta dan Grafik

Leaflet: marker laporan berwarna status, cluster, filter kategori/status, pilih lokasi dengan pin, layer TPS/bank sampah/RTH, choropleth skor kecamatan.

Recharts: (1) tren laporan masuk vs selesai, (2) laporan per kecamatan, (3) komposisi status dan kategori, (4) berat setoran bank sampah per jenis. Kartu angka: waktu respon, waktu selesai, persen tepat waktu, total kg tertabung.

Skor Kebersihan dan Lingkungan (disederhanakan): Skor = 100 − (0,5 × laporan aktif per 1.000 penduduk, dinormalisasi) − (0,3 × rata-rata hari penanganan, dinormalisasi) − (0,2 × kekurangan RTH, dinormalisasi). Untuk prototype, nilai boleh dihitung dengan query sederhana dan data dummy.

## 10. KPI

## 11. Teknologi

React + Vite, Tailwind CSS, react-leaflet, Recharts, Node.js + Express (REST API, JWT), PostgreSQL, Multer untuk upload foto. Deploy: Vercel/Netlify (frontend), Render/Railway (backend dan database). Desain di Figma.

## 12. Panduan UI/UX

Hijau teal (#0F766E) sebagai warna utama, emas tapis (#F59E0B) sebagai aksen kecil, latar putih dan abu muda, font Inter. Motif tapis tipis hanya di header dan kartu saldo. Mobile-first: bottom navigation untuk warga (Beranda, Peta, Lapor, Tabungan, Profil), tombol besar di antarmuka petugas, sidebar di dashboard admin. Warna status konsisten di seluruh aplikasi.

## 13. Risiko dan Mitigasi

# Rencana Timeline 8 Minggu

Asumsi: tim 4 orang (PM/Dokumentasi, UI/UX, Frontend, Backend/Database), durasi 8 minggu, 1 sprint = 1 minggu. Sesuaikan dengan tenggat proyek Anda.

# Struktur Trello

## A. Board dan List

Buat board Tapis Hijau, dengan list berikut:

Info dan Aturan (kartu: PRD final, link Figma, link GitHub, aturan kerja)

Backlog

Sprint Berjalan (To Do)

In Progress

Review / Testing

Done

Cara kerja: pada awal tiap minggu, pindahkan kartu minggu itu dari Backlog ke Sprint Berjalan. Setiap kartu wajib punya anggota (PIC), label, tanggal mulai dan tenggat, serta checklist.

## B. Label yang Disarankan

## C. Kartu per Minggu

Setiap baris di bawah adalah satu kartu. Isi kolom checklist sebagai checklist di dalam kartu.

### Minggu 1: Persiapan

### Minggu 2: Fondasi

### Minggu 3: Pelaporan

### Minggu 4: Peta dan Tracking

### Minggu 5: Operasional

### Minggu 6: Bank Sampah dan Edukasi

### Minggu 7: Data dan Notifikasi

### Minggu 8: Finalisasi

### Backlog Fase 2 (label Fase 2)

Adopsi Pohon; aksi komunitas; rating layanan; jadwal angkut; heatmap titik rawan; ekspor CSV; pisahkan role Pengelola Bank Sampah; notifikasi WhatsApp.

## D. Tips Membuat Timeline di Trello

Isi tanggal mulai dan tenggat pada setiap kartu (sesuai minggu di atas).

Pada tampilan Timeline (tersedia pada paket Trello tertentu), kartu otomatis tersusun berdasarkan tanggal dan dapat dikelompokkan per list atau per label. Jika tidak tersedia, gunakan tampilan Calendar atau buat list per minggu (Minggu 1 sampai Minggu 8).

Buat satu kartu penanda untuk tiap milestone (misal “Milestone: Alur lapor sampai selesai berjalan”) dan beri tenggat akhir minggu terkait.

Lakukan rapat singkat tiap Senin (rencana minggu) dan Jumat (review dan demo internal).

Aturan Done: fitur sudah diuji tim dan digabung ke branch utama.

## E. Definisi Selesai MVP

Warga dapat membuat laporan di peta, admin dapat memverifikasi dan menugaskan, petugas dapat menyelesaikan dengan foto, warga melihat timeline sampai selesai, bank sampah mencatat setoran dan saldo, dan dashboard menampilkan 4 grafik dengan data demo.

| Diambil dari | Elemen | Bentuk di aplikasi final |

| --- | --- | --- |

| Tapis Bersih | Lapor sampah, penugasan petugas, tracking, bank sampah, edukasi | Inti aplikasi (MVP) |

| SigerHijau | Kategori laporan lingkungan umum (pencemaran, pembakaran, kerusakan RTH) | Satu form laporan dengan pilihan kategori: Sampah (alur penuh) dan Lingkungan Lainnya (alur verifikasi dan tindak lanjut) |

| SigerHijau | Indeks Lingkungan Kecamatan (ILK) | Versi ringkas: Skor Kebersihan dan Lingkungan per kecamatan (choropleth peta) |

| SigerHijau | Ruang Hijau dan Adopsi Pohon | Fase 2 (nilai tambah). MVP hanya layer peta titik RTH |

| Role | Tugas utama |

| --- | --- |

| Warga | Lapor, pantau status, tabung sampah, belajar |

| Petugas Lapangan | Lihat tugas, ubah status, foto sebelum dan sesudah |

| Admin Kebersihan (termasuk pengelola bank sampah pada MVP) | Verifikasi, penugasan, input setoran, kelola data |

| Kepala Dinas | Dashboard statistik dan ekspor laporan |

| ID | Fitur | Prioritas | Tahap |

| --- | --- | --- | --- |

| F1 | Login dan registrasi 4 role | Wajib | MVP |

| F2 | Buat laporan (foto, kategori, volume, lokasi di peta) | Wajib | MVP |

| F3 | Peta laporan (marker warna status, filter, cluster) | Wajib | MVP |

| F4 | Verifikasi dan penugasan oleh admin | Wajib | MVP |

| F5 | Halaman tugas petugas (foto sebelum dan sesudah) | Wajib | MVP |

| F6 | Timeline status laporan untuk warga | Wajib | MVP |

| F7 | Bank sampah digital (harga, setoran, saldo poin) | Tinggi | MVP |

| F8 | Dashboard statistik 4 grafik (Recharts) | Wajib | MVP |

| F9 | Notifikasi dalam aplikasi | Tinggi | MVP |

| F10 | Edukasi: artikel dan kuis | Sedang | MVP (ringan) |

| F11 | Skor Kebersihan dan Lingkungan per kecamatan | Sedang | MVP (data dummy) |

| F12 | Heatmap titik rawan, layer TPS, bank sampah, RTH | Sedang | MVP lanjutan |

| F13 | Adopsi Pohon dan aksi komunitas | Rendah | Fase 2 |

| F14 | Rating layanan, jadwal angkut, ekspor CSV | Rendah | Fase 2 |

| Tabel | Kolom utama |

| --- | --- |

| roles | id, nama_role |

| users | id, nama, email, password_hash, no_hp, role_id, kecamatan_id, poin, created_at |

| kecamatan | id, nama, geojson_batas, skor_lingkungan |

| kategori_laporan | id, nama, tipe (sampah/lingkungan), ikon, warna |

| jenis_sampah | id, nama, harga_per_kg, poin_per_kg |

| laporan | id, kode, user_id, kategori_id, kecamatan_id, jenis_sampah_id, volume, deskripsi, foto_url, latitude, longitude, alamat, prioritas, status, created_at |

| penugasan | id, laporan_id, petugas_id, ditugaskan_oleh, tenggat, waktu_mulai, waktu_selesai, catatan |

| status_log | id, laporan_id, status, catatan, foto_url, diubah_oleh, created_at |

| bukti_penanganan | id, penugasan_id, foto_sebelum, foto_sesudah, catatan |

| lokasi_fasilitas | id, nama, tipe (TPS/bank_sampah/RTH), kecamatan_id, latitude, longitude, keterangan |

| nasabah | id, user_id, saldo_rupiah, total_poin |

| setoran | id, nasabah_id, jenis_sampah_id, berat_kg, nilai_rupiah, poin, dicatat_oleh, tanggal |

| konten_edukasi | id, judul, kategori, isi, gambar_url, created_at |

| kuis | id, konten_id, pertanyaan, opsi (JSON), jawaban_benar |

| notifikasi | id, user_id, judul, isi, dibaca, created_at |

| KPI | Target |

| --- | --- |

| Waktu membuat laporan | ≤ 1 menit |

| Verifikasi dalam 24 jam | ≥ 80% |

| Tugas selesai tepat waktu | ≥ 80% |

| Laporan selesai | ≥ 85% |

| Skor kegunaan (SUS) | ≥ 70 |

| Nasabah dan sampah tertabung (uji coba) | ≥ 30 nasabah, ≥ 200 kg |

| Risiko | Mitigasi |

| --- | --- |

| Lingkup melebar | Patuhi daftar MVP, fitur Fase 2 hanya jika sprint 8 longgar |

| Peta dan upload foto bermasalah | Kerjakan lebih awal (Minggu 3 dan 4) |

| Integrasi frontend dan backend terlambat | Sepakati kontrak API di Minggu 2, mulai dengan mock data |

| Tidak ada data riil | Seed data dummy realistis sejak Minggu 3 |

| Anggota tim tidak merata | Satu PIC per kartu, review mingguan |

| Minggu | Sprint | Target utama | Milestone |

| --- | --- | --- | --- |

| 1 | Persiapan | PRD final, riset, wireframe awal, setup repo | PRD disetujui |

| 2 | Fondasi | UI kit, setup proyek, database, autentikasi | Login 4 role berjalan |

| 3 | Pelaporan | Form laporan, upload foto, pilih lokasi di peta | Warga bisa kirim laporan |

| 4 | Peta dan Tracking | Peta marker, filter, detail dan timeline status | Peta laporan hidup |

| 5 | Operasional | Verifikasi, penugasan, halaman petugas | Alur lapor sampai selesai tuntas |

| 6 | Bank Sampah dan Edukasi | Setoran, saldo, artikel, kuis | Modul warga lengkap |

| 7 | Data dan Notifikasi | Dashboard Recharts, skor kecamatan, notifikasi | Dashboard siap demo |

| 8 | Finalisasi | Testing, perbaikan bug, seed data, deploy, presentasi | Demo akhir |

| Label | Warna | Untuk |

| --- | --- | --- |

| UI/UX | Ungu | Desain dan wireframe |

| Frontend | Biru | React, Tailwind, Leaflet, Recharts |

| Backend | Hijau | API Express |

| Database | Oranye | Skema, migrasi, seed |

| GIS | Teal | Peta |

| Dokumentasi | Abu | PRD, laporan, slide |

| Testing | Merah | Uji dan perbaikan bug |

| Fase 2 | Hitam | Fitur opsional |

| Kartu | Label | PIC | Checklist |

| --- | --- | --- | --- |

| Finalisasi PRD dan lingkup MVP | Dokumentasi | PM | Baca PRD; sepakati fitur MVP; tetapkan fitur Fase 2 |

| Riset kebutuhan pengguna | Dokumentasi | PM | Wawancara 3 warga; wawancara 1 petugas/dinas; ringkas pain points |

| Wireframe halaman utama | UI/UX | UI/UX | Beranda; Lapor; Peta; Tugas petugas; Dashboard admin |

| Setup repository dan struktur folder | Frontend | Frontend | Buat repo; struktur client/server; aturan branch |

| Rancang ERD | Database | Backend | Gambar ERD; review tim; finalisasi |

| Kartu | Label | PIC | Checklist |

| --- | --- | --- | --- |

| UI kit dan desain high-fidelity | UI/UX | UI/UX | Warna dan font; komponen tombol, kartu, form; mobile dan desktop |

| Setup React + Vite + Tailwind | Frontend | Frontend | Inisialisasi; konfigurasi Tailwind; routing dasar; layout per role |

| Setup Express + PostgreSQL | Backend | Backend | Koneksi DB; migrasi tabel; struktur folder API |

| Autentikasi dan role | Backend | Backend | Register; login JWT; middleware role |

| Halaman login dan registrasi | Frontend | Frontend | Form; validasi; simpan token; redirect per role |

| Kontrak API (daftar endpoint) | Dokumentasi | Backend | Daftar endpoint; contoh request dan response; bagikan ke tim |

| Kartu | Label | PIC | Checklist |

| --- | --- | --- | --- |

| API buat laporan dan upload foto | Backend | Backend | POST laporan; Multer; validasi ukuran foto; kode laporan unik |

| Form buat laporan | Frontend | Frontend | Kategori; foto; volume; deskripsi; validasi |

| Pemilih lokasi di peta | GIS | Frontend | Leaflet; marker draggable; tombol lokasi saya |

| Seed data dummy | Database | Backend | Kecamatan; kategori; jenis sampah; 20 laporan |

| Halaman Laporan Saya | Frontend | Frontend | Daftar; filter status; kartu laporan |

| Kartu | Label | PIC | Checklist |

| --- | --- | --- | --- |

| Peta laporan publik | GIS | Frontend | Marker warna status; cluster; popup |

| Filter peta | GIS | Frontend | Kategori; status; periode |

| API daftar dan detail laporan | Backend | Backend | GET list; GET detail; filter query |

| Halaman detail dan timeline status | Frontend | Frontend | Timeline vertikal; foto; catatan |

| Layer TPS, bank sampah, RTH | GIS | Frontend | Data fasilitas; toggle layer |

| Kartu | Label | PIC | Checklist |

| --- | --- | --- | --- |

| Antrean verifikasi admin | Frontend | Frontend | Daftar menunggu; tombol Valid/Tolak; alasan penolakan |

| API verifikasi dan penugasan | Backend | Backend | Ubah status; buat penugasan; catat status_log |

| Form penugasan | Frontend | Frontend | Pilih petugas; tenggat; prioritas |

| Halaman tugas petugas | Frontend | Frontend | Daftar tugas; tombol Mulai dan Selesai; unggah foto sebelum dan sesudah |

| API penanganan petugas | Backend | Backend | Update status; simpan bukti; validasi petugas |

| Uji alur lapor sampai selesai | Testing | PM | Skenario dari warga sampai selesai; catat bug |

| Kartu | Label | PIC | Checklist |

| --- | --- | --- | --- |

| API bank sampah | Backend | Backend | Jenis sampah dan harga; setoran dengan transaction; hitung saldo dan poin |

| Halaman input setoran (admin) | Frontend | Frontend | Pilih nasabah; jenis; berat; hitung otomatis |

| Halaman tabungan warga | Frontend | Frontend | Saldo; riwayat; mockup tukar poin |

| Modul edukasi | Frontend | Frontend | Daftar artikel; detail artikel; 5 artikel dummy |

| Kuis edukasi | Frontend | Frontend | 10 soal; skor; penjelasan jawaban |

| Kartu | Label | PIC | Checklist |

| --- | --- | --- | --- |

| API statistik | Backend | Backend | Tren; per kecamatan; status; berat setoran |

| Dashboard admin dan Kepala Dinas | Frontend | Frontend | 4 grafik Recharts; kartu angka; filter periode |

| Skor kebersihan kecamatan | GIS | Backend + Frontend | Hitung skor; choropleth peta; legenda |

| Notifikasi dalam aplikasi | Backend | Backend | Tabel notifikasi; pemicu saat status berubah; tandai dibaca |

| UI notifikasi | Frontend | Frontend | Ikon lonceng; daftar; badge |

| Polishing UI | UI/UX | UI/UX | Konsistensi warna; responsif; empty state dan loading |

| Kartu | Label | PIC | Checklist |

| --- | --- | --- | --- |

| Pengujian menyeluruh | Testing | Semua | Uji tiap role; uji di ponsel; catat dan perbaiki bug |

| Uji kegunaan (SUS) | Testing | PM | 5 responden; isi kuesioner; hitung skor |

| Deploy aplikasi | Backend | Backend + Frontend | Deploy backend dan DB; deploy frontend; uji link publik |

| Siapkan data demo | Database | Backend | Reset data; akun demo tiap role; skenario demo |

| Slide presentasi dan naskah demo | Dokumentasi | PM + UI/UX | Latar belakang; solusi; demo alur; KPI; rencana lanjut |

| Laporan akhir | Dokumentasi | PM | Susun PRD, ERD, tangkapan layar, hasil uji |

| Latihan presentasi | Dokumentasi | Semua | Latihan 2 kali; waktu 10 menit; antisipasi pertanyaan |
