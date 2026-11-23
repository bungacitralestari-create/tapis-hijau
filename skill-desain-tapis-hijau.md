# Skill Desain UI — Tapis Hijau

## Tujuan

Skill ini digunakan untuk merancang dan mengembangkan antarmuka web bertema **Tapis Hijau — DLH Kota Bandar Lampung** dengan gaya dashboard pemerintahan modern, profesional, bersih, informatif, dan tetap memiliki identitas lokal Lampung.

Skill ini dibuat berdasarkan pola desain yang terdapat pada kode HTML/Tailwind Tapis Hijau, termasuk dashboard, peta laporan, verifikasi, bank sampah, edukasi, login, registrasi, notifikasi, dan halaman warga.

---

## 1. Identitas Visual

### Nama Produk
**Tapis Hijau**

### Konteks
Sistem monitoring kebersihan dan lingkungan hidup untuk **DLH Kota Bandar Lampung**.

### Karakter desain
- Modern
- Profesional
- Civic/government dashboard
- Ramah lingkungan
- Bersih dan tidak terlalu dekoratif
- Informatif
- Mudah dipindai dalam waktu singkat
- Memiliki sentuhan budaya Lampung melalui aksen Tapis
- Mengutamakan keterbacaan data

Jangan membuat desain seperti landing page startup yang terlalu ramai. Gunakan pendekatan **operational dashboard** yang serius tetapi tetap modern.

---

## 2. Warna Utama

Gunakan palet warna berikut sebagai dasar desain:

### Primary
- `#005C55` — hijau tua utama
- `#0F766E` — primary container
- `#80D5CB` — inverse/light primary
- `#9CF2E8` — primary fixed

### Secondary
- `#3B665F`
- `#BDECE2`
- `#A2D0C6`

### Tertiary / Aksen Lampung
- `#734700` — cokelat keemasan
- `#945D00`
- `#FFB95F`
- `#FFDDB8`

Warna tertiary digunakan sebagai aksen, bukan warna dominan.

### Background dan Surface
- `#FAF8FF` — background utama
- `#FFFFFF` — surface/container terbersih
- `#F2F3FF` — surface container low
- `#EAEDFF` — surface container
- `#E2E7FF` — surface container high
- `#DAE2FD` — surface container highest

### Text
- `#131B2E` — teks utama
- `#3E4947` — teks sekunder
- `#6E7977` — outline/teks pendukung

### Status
Gunakan warna status yang jelas:
- Error/urgent: `#BA1A1A`
- Success: hijau sekitar `#16A34A`
- Warning: oranye sekitar `#D97706`
- Info: biru sekitar `#0284C7`
- Assigned: ungu sekitar `#7E22CE`

Status harus ditampilkan melalui badge/chip yang ringkas, bukan blok warna besar.

---

## 3. Typography

Gunakan **Inter** sebagai font utama.

### Hierarki
- Headline besar: 28px, line-height 36px, weight 600
- Headline mobile: 24px, line-height 32px
- Headline medium: 20px, line-height 28px
- Title medium: 18px, line-height 26px
- Title small: 16px, line-height 24px
- Body large: 16px, line-height 24px
- Body medium: 14px, line-height 20px
- Body small: 12px, line-height 16px
- Label medium: 14px, line-height 20px, weight 500
- Label small: 12px, line-height 16px, weight 600
- Label extra small: 11px, line-height 14px, weight 600

Gunakan font-weight 600 untuk judul dan label penting. Hindari penggunaan bold berlebihan.

---

## 4. Layout Utama Dashboard

Gunakan pola:

```text
┌──────────────────────────────────────────────────────┐
│ Sidebar │ Top Header                                │
│         ├───────────────────────────────────────────┤
│         │ Page Header                                │
│         │                                            │
│         │ KPI / Statistic Cards                     │
│         │                                            │
│         │ Main Content             │ Supporting      │
│         │                         │ Widgets         │
│         │                         │                 │
└─────────┴─────────────────────────┴─────────────────┘
```

### Sidebar
- Fixed di sisi kiri
- Lebar sekitar `w-72`
- Background putih
- Shadow sangat tipis
- Logo + nama sistem di bagian atas
- Garis aksen horizontal hijau → emas → hijau
- Navigation menggunakan ikon Material Symbols
- Item aktif memakai primary container
- Item nonaktif memakai teks muted
- Status operasional berada di bagian bawah sidebar

Contoh menu:
1. Dashboard Utama
2. Peta & Titik Laporan
3. Verifikasi & Penugasan
4. Bank Sampah Digital
5. Edukasi & Panduan
6. Pengaturan Sistem

### Top Header
- Fixed
- Tinggi sekitar 64px
- Background semi-transparan
- Backdrop blur
- Shadow tipis
- Search bar di kiri
- Status/program badge
- Notification button
- Profile user di kanan

---

## 5. Spacing

Gunakan sistem spacing yang konsisten:

- `4px` — space-xs
- `8px` — space-sm
- `16px` — space-md
- `24px` — space-lg
- `32px` — space-xl
- Margin umum desktop sekitar `32px`
- Margin mobile sekitar `16px`

Jangan menempelkan elemen secara rapat. Dashboard harus terasa lega.

---

## 6. Border Radius

Gunakan radius yang lembut:

- Default: 4px
- Small component: 8px
- Card: 12px
- Main card/section: 16px
- Badge/chip: full/9999px

Hindari card yang terlalu bulat seperti desain aplikasi hiburan.

---

## 7. Cards

Card menjadi komponen utama sistem.

Gunakan:
- Background putih
- Shadow tipis
- Padding 24px untuk card utama
- Border radius 12–16px
- Hover shadow sedikit lebih kuat
- Tidak menggunakan border tebal

### KPI Card

Struktur:

```text
Label
Angka besar
Status/perbandingan
Icon
```

Contoh:
- Total Laporan Masuk
- Laporan Ditangani & Selesai
- Dalam Penanganan Regu
- Sampah Terkelola

Angka harus menjadi elemen paling menonjol.

---

## 8. Aksen Tapis Lampung

Identitas Tapis digunakan sebagai **accent**, bukan background utama.

Gunakan:
- Gradient hijau → emas → hijau
- Garis dekoratif tipis
- Geometric diamond/diamond nested pattern
- Aksen kecil di sudut card
- Ornamen SVG sederhana dengan opacity rendah

Contoh motif:

```html
<svg>
  <polygon points="50,5 95,50 50,95 5,50"></polygon>
  <polygon
    fill="none"
    points="50,25 75,50 50,75 25,50"
    stroke="currentColor"
    stroke-width="4">
  </polygon>
</svg>
```

Jangan memenuhi halaman dengan motif Tapis.

---

## 9. Icon System

Gunakan **Material Symbols Outlined**.

Ikon harus konsisten dan informatif.

Contoh:
- Dashboard → `dashboard`
- Lokasi → `location_on`
- Penugasan → `assignment_turned_in`
- Daur ulang → `recycling`
- Edukasi → `menu_book`
- Pengaturan → `settings`
- Search → `search`
- Notifikasi → `notifications`
- Sampah → `recycling`
- Peta → `map`
- Orang → `person`
- Armada → `local_shipping`
- Verifikasi → `verified`
- Selesai → `done_all`

Jangan memakai emoji sebagai pengganti ikon utama.

---

## 10. Tombol

### Primary Button
Gunakan hijau primary.

Karakter:
- Rounded 8–12px
- Padding horizontal 16–24px
- Tinggi sekitar 40–48px
- Ikon + teks jika dibutuhkan
- Hover menjadi sedikit lebih gelap
- Active menggunakan scale kecil

### Secondary Button
Gunakan surface/container.

### Destructive Button
Gunakan error secara terukur.

Contoh:
- Tolak Aduan
- Hapus
- Batalkan

Jangan membuat semua tombol menggunakan warna hijau.

---

## 11. Status Badge

Gunakan chip berbentuk pill.

Contoh:

```text
Menunggu Verifikasi
Terverifikasi
Ditugaskan
Dalam Penanganan
Selesai
```

Setiap status harus mempunyai warna yang berbeda tetapi tetap soft.

Gunakan kombinasi:
- Background soft
- Text warna lebih kuat
- Font 11–12px
- Weight 600

---

## 12. Dashboard Data

Dashboard harus memprioritaskan informasi yang paling penting.

Urutan yang disarankan:

1. Page header
2. Filter periode
3. KPI cards
4. Laporan terbaru
5. Peta sebaran
6. Statistik kecamatan
7. Regu lapangan
8. Edukasi/program warga

Gunakan layout grid responsif:

```text
Mobile:
1 kolom

Tablet:
2 kolom

Desktop:
4 KPI cards
7/5 atau 8/4 untuk konten utama
```

---

## 13. Tabel dan Daftar Laporan

Daftar laporan jangan dibuat terlalu padat.

Setiap item laporan dapat berisi:
- Nomor tiket
- Waktu
- Status
- Judul masalah
- Pelapor
- Kecamatan
- Petugas
- Prioritas
- Progress
- Action button

Gunakan divider atau spacing antar item.

Contoh ticket:
`TH-2611-0107`

Nomor tiket menggunakan warna primary dan font semi-bold.

---

## 14. Peta

Peta merupakan elemen penting sistem.

Desain peta:
- Rounded 12px
- Tinggi sekitar 176px untuk preview
- Full map dapat lebih tinggi
- Overlay transparan
- Marker menggunakan warna status
- Badge jumlah titik aktif di atas peta
- Informasi lokasi menggunakan icon

Contoh label:

```text
20 Titik Pantau Aktif
```

Peta harus terasa sebagai bagian dari dashboard, bukan sekadar gambar dekorasi.

---

## 15. Grafik dan Analitik

Gunakan visualisasi yang sederhana:
- Bar chart
- Progress bar
- Distribusi per kecamatan
- KPI
- Trend periode

Progress bar:
- Track memakai surface container
- Fill memakai primary/status color
- Rounded
- Tinggi sekitar 8–10px

Hindari grafik 3D atau terlalu banyak warna.

---

## 16. Widget Regu Lapangan

Gunakan card list.

Setiap personel dapat memiliki:

```text
[Avatar]
Nama
Status
Unit
Armada / tiket yang sedang ditangani
```

Status:
- Di Lapangan
- Bertugas
- Siaga Posko

Avatar dapat menggunakan inisial jika foto tidak tersedia.

---

## 17. Banner Edukasi

Banner edukasi dapat menggunakan gradient hijau.

Struktur:

```text
Badge
Judul
Deskripsi
Metric/insentif
CTA
```

Gunakan aksen Tapis geometric secara halus.

Contoh tema:
**Program Pilah Sampah dari Rumah Berhadiah Saldo E-Wallet**

Banner boleh lebih visual dibanding card data biasa.

---

## 18. Form dan Halaman Login

Gunakan desain yang lebih sederhana.

### Login
- Background surface
- Card login putih
- Logo Tapis Hijau
- Judul
- Input identitas
- Input password
- Toggle visibility password
- Tombol login primary
- Status alert jika diperlukan
- Link bantuan/registrasi

### Form
Input harus:
- Jelas labelnya
- Memiliki focus state
- Memiliki error state
- Memiliki placeholder yang informatif
- Tidak menggunakan border terlalu gelap

---

## 19. Halaman Warga

Untuk halaman warga, pertahankan design system yang sama tetapi sedikit lebih ramah.

Gunakan:
- KPI laporan warga
- Poin Tapis Hijau
- Level kepedulian
- Riwayat laporan
- Edukasi
- Kuis
- Reward

Elemen reward boleh memakai warna tertiary/gold.

---

## 20. Micro-interaction

Gunakan animasi ringan:

- Hover shadow
- Hover background
- Transition 150–300ms
- Progress animation
- Pulse untuk status real-time
- Spinner ketika proses
- Button disabled ketika sedang memproses
- Toast/alert untuk feedback

Jangan menggunakan animasi besar yang mengganggu pekerjaan operator.

---

## 21. Responsive Design

Wajib mendukung:

### Mobile
- Sidebar berubah menjadi menu/drawer
- Grid menjadi 1 kolom
- Tombol dapat full width
- Search menjadi lebih sederhana
- Card tetap mudah dibaca

### Tablet
- Grid 2 kolom
- Sidebar dapat diperkecil

### Desktop
- Sidebar fixed
- Header fixed
- Grid 4 kolom untuk KPI
- Main content 7/5 atau 8/4

---

## 22. Accessibility

Pastikan:
- Kontras teks cukup
- Tombol memiliki label jelas
- Icon button memiliki `aria-label`
- Input memiliki label
- Status tidak hanya dibedakan berdasarkan warna
- Focus state terlihat
- Ukuran teks minimal nyaman dibaca
- Jangan menggunakan warna sebagai satu-satunya informasi

---

## 23. Tailwind CSS

Gunakan Tailwind CSS dan manfaatkan design token.

Contoh:

```html
<body class="bg-surface font-body-md text-on-surface antialiased">
```

Gunakan class semantic seperti:
- `bg-primary`
- `bg-primary-container`
- `text-primary`
- `bg-surface-container-lowest`
- `bg-surface-container`
- `text-on-surface`
- `text-on-surface-variant`
- `bg-secondary-fixed`
- `bg-tertiary-fixed`

Hindari terlalu banyak hard-coded color jika token yang sesuai sudah tersedia.

---

## 24. Prinsip Konsistensi

Setiap halaman baru harus:

1. Menggunakan font Inter.
2. Menggunakan palet Tapis Hijau.
3. Memakai sidebar dan header yang konsisten untuk halaman internal.
4. Menggunakan Material Symbols.
5. Menggunakan radius yang konsisten.
6. Menggunakan shadow yang lembut.
7. Menggunakan spacing yang konsisten.
8. Memakai status badge yang konsisten.
9. Memakai aksen Tapis hanya sebagai identitas visual.
10. Memprioritaskan keterbacaan data.

---

## 25. Aturan Anti-Design Berlebihan

Jangan:
- Menggunakan gradient di setiap card.
- Menggunakan terlalu banyak warna.
- Menggunakan glassmorphism berlebihan.
- Menggunakan neon green.
- Menggunakan animasi besar.
- Menggunakan font dekoratif.
- Menggunakan shadow berat.
- Membuat semua komponen berbentuk pill.
- Menambahkan ornamen Tapis di setiap bagian.
- Membuat dashboard terlihat seperti aplikasi game.

Target visual:

**Government dashboard + modern civic technology + environmental system + subtle Lampung identity.**

---

## 26. Prompt Behavior untuk AI Design Agent

Saat AI diminta membuat atau memperbaiki halaman, ikuti instruksi:

> Pertahankan Design System Tapis Hijau. Gunakan Inter sebagai font utama, palet hijau teal sebagai primary, warna emas/cokelat sebagai aksen Tapis Lampung, background surface yang sangat terang, card putih dengan shadow lembut, Material Symbols Outlined, radius 8–16px, spacing konsisten, dan layout dashboard pemerintahan modern. Prioritaskan keterbacaan, data hierarchy, responsive design, accessibility, dan workflow operator. Jangan mengubah identitas visual utama tanpa alasan. Gunakan aksen Tapis Lampung secara subtle dan jangan membuat desain terlalu dekoratif.

---

## 27. Checklist Sebelum Final

### Visual
- [ ] Font Inter digunakan
- [ ] Primary hijau konsisten
- [ ] Aksen emas hanya sebagai pendukung
- [ ] Background terang
- [ ] Card tidak terlalu berat
- [ ] Shadow lembut
- [ ] Radius konsisten
- [ ] Ikon Material Symbols

### UX
- [ ] Hierarki informasi jelas
- [ ] CTA mudah ditemukan
- [ ] Status mudah dipahami
- [ ] Feedback setelah action tersedia
- [ ] Search/filter mudah digunakan
- [ ] Responsive

### Civic Dashboard
- [ ] Informasi operasional menjadi prioritas
- [ ] Data mudah dipindai
- [ ] Status laporan jelas
- [ ] Peta mudah ditemukan
- [ ] Informasi petugas/regu terlihat
- [ ] Statistik dapat dibandingkan
- [ ] Tidak terasa seperti dashboard marketing

### Branding
- [ ] Nama Tapis Hijau konsisten
- [ ] Identitas DLH Kota Bandar Lampung terlihat
- [ ] Motif Tapis digunakan secara subtle
- [ ] Warna hijau menjadi identitas utama
