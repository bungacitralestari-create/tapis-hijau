// =============================================================================
// SEED DATA TAPIS HIJAU - DLH KOTA BANDAR LAMPUNG
// =============================================================================

export const initialRoles = [
  { id: 1, nama_role: 'Warga' },
  { id: 2, nama_role: 'Petugas' },
  { id: 3, nama_role: 'Admin' },
  { id: 4, nama_role: 'Kadis' }
];

export const initialKecamatan = [
  { id: 1, nama: 'Tanjung Karang Pusat', skor_lingkungan: 82.5, lat: -5.4131, lng: 105.2575, total_penduduk: 85000, rth_persen: 18.2 },
  { id: 2, nama: 'Kedaton', skor_lingkungan: 76.0, lat: -5.3789, lng: 105.2601, total_penduduk: 92000, rth_persen: 14.5 },
  { id: 3, nama: 'Sukarame', skor_lingkungan: 88.0, lat: -5.3892, lng: 105.3025, total_penduduk: 78000, rth_persen: 22.0 },
  { id: 4, nama: 'Teluk Betung Selatan', skor_lingkungan: 69.5, lat: -5.4520, lng: 105.2678, total_penduduk: 105000, rth_persen: 11.8 },
  { id: 5, nama: 'Way Halim', skor_lingkungan: 84.0, lat: -5.3908, lng: 105.2764, total_penduduk: 81000, rth_persen: 19.5 },
  { id: 6, nama: 'Kemiling', skor_lingkungan: 91.5, lat: -5.4055, lng: 105.2180, total_penduduk: 74000, rth_persen: 26.4 },
  { id: 7, nama: 'Rajabasa', skor_lingkungan: 79.0, lat: -5.3610, lng: 105.2440, total_penduduk: 88000, rth_persen: 16.0 },
  { id: 8, nama: 'Panjang', skor_lingkungan: 65.0, lat: -5.4740, lng: 105.3210, total_penduduk: 96000, rth_persen: 9.5 }
];

export const initialUsers = [
  {
    id: 1,
    nama: 'Ahmad Fauzi (Warga)',
    email: 'warga@tapishijau.go.id',
    role_id: 1,
    role_name: 'Warga',
    no_hp: '081278990011',
    kecamatan_id: 1,
    poin: 450
  },
  {
    id: 2,
    nama: 'Budi Santoso (Regu Alpha TRC)',
    email: 'petugas@tapishijau.go.id',
    role_id: 2,
    role_name: 'Petugas',
    no_hp: '081399882233',
    kecamatan_id: 1,
    poin: 0,
    unit: 'Regu TRC Bersih 01',
    armada: 'Dump Truck BE-9021-AZ'
  },
  {
    id: 3,
    nama: 'Siti Rahma (Operator Admin & Bank Sampah)',
    email: 'admin@tapishijau.go.id',
    role_id: 3,
    role_name: 'Admin',
    no_hp: '081122334455',
    kecamatan_id: 1,
    poin: 0
  },
  {
    id: 4,
    nama: 'Ir. H. Hendra Wijaya, M.Si (Kepala Dinas)',
    email: 'kadis@tapishijau.go.id',
    role_id: 4,
    role_name: 'Kadis',
    no_hp: '081177665544',
    kecamatan_id: 1,
    poin: 0
  },
  {
    id: 5,
    nama: 'Doni Pratama (Petugas Lapangan 02)',
    email: 'petugas2@tapishijau.go.id',
    role_id: 2,
    role_name: 'Petugas',
    no_hp: '081388776655',
    kecamatan_id: 3,
    poin: 0,
    unit: 'Regu Sapu Jalanan Sukarame',
    armada: 'Motor Roda Tiga BE-4411-AY'
  }
];

export const initialKategori = [
  { id: 1, nama: 'Tumpukan Sampah Liar', tipe: 'sampah', ikon: 'delete_sweep', warna: '#BA1A1A' },
  { id: 2, nama: 'TPS Overload / Meluber', tipe: 'sampah', ikon: 'delete', warna: '#EA580C' },
  { id: 3, nama: 'Saluran Tersumbat Sampah', tipe: 'sampah', ikon: 'water_damage', warna: '#0284C7' },
  { id: 4, nama: 'Pohon Tumbang / RTH Rusak', tipe: 'lingkungan', ikon: 'park', warna: '#16A34A' },
  { id: 5, nama: 'Pembakaran Sampah Terbuka', tipe: 'lingkungan', ikon: 'local_fire_department', warna: '#D97706' },
  { id: 6, nama: 'Pencemaran Limbah Cair', tipe: 'lingkungan', ikon: 'opacity', warna: '#7E22CE' }
];

export const initialJenisSampah = [
  { id: 1, nama: 'Botol Plastik PET (Bersih)', harga_per_kg: 3500, poin_per_kg: 35 },
  { id: 2, nama: 'Kardus & Kertas Bekas', harga_per_kg: 2200, poin_per_kg: 20 },
  { id: 3, nama: 'Kaleng Aluminium & Besi', harga_per_kg: 8500, poin_per_kg: 80 },
  { id: 4, nama: 'Minyak Jelantah Dapur', harga_per_kg: 6500, poin_per_kg: 65 },
  { id: 5, nama: 'Kaca Beling / Botol Utuh', harga_per_kg: 1200, poin_per_kg: 10 }
];

export const initialFasilitas = [
  { id: 1, nama: 'TPS 3R Kedaton Berseri', tipe: 'TPS', kecamatan_id: 2, lat: -5.3812, lng: 105.2635, keterangan: 'TPS Terpadu Pengolahan Kompos' },
  { id: 2, nama: 'Bank Sampah Induk Emersia Sejahtera', tipe: 'bank_sampah', kecamatan_id: 1, lat: -5.4180, lng: 105.2530, keterangan: 'Buka Senin - Sabtu 08.00 - 16.00' },
  { id: 3, nama: 'Taman Gajah (Elephant Park) RTH', tipe: 'RTH', kecamatan_id: 1, lat: -5.4215, lng: 105.2610, keterangan: 'Ruang Terbuka Hijau & Komunitas' },
  { id: 4, nama: 'TPS Pasar Bawah Raden Intan', tipe: 'TPS', kecamatan_id: 1, lat: -5.4110, lng: 105.2588, keterangan: 'Penampungan Sementara Sampah Pasar' },
  { id: 5, nama: 'Bank Sampah Sukarame Berkah', tipe: 'bank_sampah', kecamatan_id: 3, lat: -5.3870, lng: 105.3050, keterangan: 'Penerimaan Plastik, Kertas & Jelantah' },
  { id: 6, nama: 'Hutan Kota Way Halim', tipe: 'RTH', kecamatan_id: 5, lat: -5.3940, lng: 105.2780, keterangan: 'Zona Resapan Air dan Taman Kota' }
];

export const initialNasabah = [
  { id: 1, user_id: 1, nama: 'Ahmad Fauzi', saldo_rupiah: 145000, total_poin: 450, no_rekening: 'BS-TKP-0891' }
];

export const initialSetoran = [
  { id: 1, nasabah_id: 1, user_id: 1, jenis_sampah_id: 1, jenis_nama: 'Botol Plastik PET (Bersih)', berat_kg: 12.5, nilai_rupiah: 43750, poin: 125, dicatat_oleh: 3, tanggal: '2026-11-18 10:30' },
  { id: 2, nasabah_id: 1, user_id: 1, jenis_sampah_id: 2, jenis_nama: 'Kardus & Kertas Bekas', berat_kg: 24.0, nilai_rupiah: 52800, poin: 240, dicatat_oleh: 3, tanggal: '2026-11-20 14:15' },
  { id: 3, nasabah_id: 1, user_id: 1, jenis_sampah_id: 4, jenis_nama: 'Minyak Jelantah Dapur', berat_kg: 7.5, nilai_rupiah: 48750, poin: 75, dicatat_oleh: 3, tanggal: '2026-11-22 09:00' }
];

export const initialReports = [
  {
    id: 1,
    kode: 'TH-2611-0001',
    user_id: 1,
    pelapor_nama: 'Ahmad Fauzi',
    kategori_id: 1,
    kategori_nama: 'Tumpukan Sampah Liar',
    tipe: 'sampah',
    kecamatan_id: 1,
    kecamatan_nama: 'Tanjung Karang Pusat',
    volume: 'Besar (1 Truk)',
    deskripsi: 'Tumpukan sampah plastik rumah tangga liar di pinggir Jl. Raden Intan belakang pertokoan, menimbulkan bau menyengat.',
    foto_url: 'https://images.unsplash.com/photo-1605600659873-d808a13e4d2a?auto=format&fit=crop&w=800&q=80',
    latitude: -5.4128,
    longitude: 105.2582,
    alamat: 'Jl. Raden Intan No. 45, Enggal, Tj. Karang Pusat',
    prioritas: 'Tinggi',
    status: 'Menunggu Verifikasi',
    created_at: '2026-11-23 08:15',
    timeline: [
      { status: 'Menunggu Verifikasi', time: '2026-11-23 08:15', catatan: 'Laporan dikirim oleh warga', user: 'Ahmad Fauzi' }
    ]
  },
  {
    id: 2,
    kode: 'TH-2611-0002',
    user_id: 1,
    pelapor_nama: 'Ahmad Fauzi',
    kategori_id: 2,
    kategori_nama: 'TPS Overload / Meluber',
    tipe: 'sampah',
    kecamatan_id: 2,
    kecamatan_nama: 'Kedaton',
    volume: 'Sedang (3-5 Gerobak)',
    deskripsi: 'Kontainer TPS meluber ke badan jalan dekat pasar koga, mengganggu arus lalu lintas pagi.',
    foto_url: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=800&q=80',
    latitude: -5.3820,
    longitude: 105.2615,
    alamat: 'Dekat Pasar Koga, Jl. Teuku Umar, Kedaton',
    prioritas: 'Darurat',
    status: 'Terverifikasi',
    created_at: '2026-11-23 07:40',
    timeline: [
      { status: 'Menunggu Verifikasi', time: '2026-11-23 07:40', catatan: 'Laporan dikirim oleh warga', user: 'Ahmad Fauzi' },
      { status: 'Terverifikasi', time: '2026-11-23 08:05', catatan: 'Diverifikasi oleh Admin DLH. Segera kirim unit penjemputan.', user: 'Siti Rahma (Admin)' }
    ]
  },
  {
    id: 3,
    kode: 'TH-2611-0003',
    user_id: 1,
    pelapor_nama: 'Rian Kurniawan',
    kategori_id: 1,
    kategori_nama: 'Tumpukan Sampah Liar',
    tipe: 'sampah',
    kecamatan_id: 3,
    kecamatan_nama: 'Sukarame',
    volume: 'Besar (1 Truk)',
    deskripsi: 'Pembuangan puing dan sampah rumah tangga di lahan kosong dekat bundaran ITERA/Sukarame.',
    foto_url: 'https://images.unsplash.com/photo-1537084642907-629340c7e59c?auto=format&fit=crop&w=800&q=80',
    latitude: -5.3880,
    longitude: 105.3015,
    alamat: 'Jl. Ryacudu Lahan Kosong Blok B, Sukarame',
    prioritas: 'Normal',
    status: 'Ditugaskan',
    petugas_id: 5,
    petugas_nama: 'Doni Pratama',
    tenggat: '2026-11-24 12:00',
    created_at: '2026-11-22 14:20',
    timeline: [
      { status: 'Menunggu Verifikasi', time: '2026-11-22 14:20', catatan: 'Laporan masuk', user: 'Rian' },
      { status: 'Terverifikasi', time: '2026-11-22 15:00', catatan: 'Laporan valid', user: 'Siti Rahma' },
      { status: 'Ditugaskan', time: '2026-11-22 15:30', catatan: 'Ditugaskan ke Doni Pratama (Motor Roda Tiga Sukarame)', user: 'Siti Rahma' }
    ]
  },
  {
    id: 4,
    kode: 'TH-2611-0004',
    user_id: 1,
    pelapor_nama: 'Dewi Lestari',
    kategori_id: 3,
    kategori_nama: 'Saluran Tersumbat Sampah',
    tipe: 'sampah',
    kecamatan_id: 4,
    kecamatan_nama: 'Teluk Betung Selatan',
    volume: 'Sedang (3-5 Gerobak)',
    deskripsi: 'Gorong-gorong drainase tertimbun kantong plastik dan botol minuman, air mulai menggenang.',
    foto_url: 'https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&w=800&q=80',
    latitude: -5.4510,
    longitude: 105.2690,
    alamat: 'Jl. Ikan Hiu, Teluk Betung Selatan',
    prioritas: 'Tinggi',
    status: 'Dalam Penanganan',
    petugas_id: 2,
    petugas_nama: 'Budi Santoso',
    foto_sebelum: 'https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&w=800&q=80',
    created_at: '2026-11-22 10:10',
    timeline: [
      { status: 'Menunggu Verifikasi', time: '2026-11-22 10:10', catatan: 'Laporan masuk', user: 'Dewi' },
      { status: 'Terverifikasi', time: '2026-11-22 10:45', catatan: 'Laporan disetujui', user: 'Admin' },
      { status: 'Ditugaskan', time: '2026-11-22 11:00', catatan: 'Ditugaskan ke Regu TRC 01 Budi Santoso', user: 'Admin' },
      { status: 'Dalam Penanganan', time: '2026-11-23 09:00', catatan: 'Petugas tiba di lokasi dan memulai pengangkutan. Foto kondisi sebelum diunggah.', user: 'Budi Santoso' }
    ]
  },
  {
    id: 5,
    kode: 'TH-2611-0005',
    user_id: 1,
    pelapor_nama: 'Hendra Saputra',
    kategori_id: 1,
    kategori_nama: 'Tumpukan Sampah Liar',
    tipe: 'sampah',
    kecamatan_id: 5,
    kecamatan_nama: 'Way Halim',
    volume: 'Besar (1 Truk)',
    deskripsi: 'Sampah pasar liar di trotoar depan ruko kosong Jl. Ki Maja.',
    foto_url: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=80',
    foto_sebelum: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=80',
    foto_sesudah: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    latitude: -5.3915,
    longitude: 105.2750,
    alamat: 'Jl. Ki Maja No. 88, Way Halim',
    prioritas: 'Tinggi',
    status: 'Selesai',
    petugas_id: 2,
    petugas_nama: 'Budi Santoso',
    created_at: '2026-11-21 09:30',
    timeline: [
      { status: 'Menunggu Verifikasi', time: '2026-11-21 09:30', catatan: 'Laporan warga dibuat', user: 'Hendra' },
      { status: 'Terverifikasi', time: '2026-11-21 10:00', catatan: 'Validasi admin', user: 'Admin' },
      { status: 'Ditugaskan', time: '2026-11-21 10:15', catatan: 'Tugaskan regu kebersihan', user: 'Admin' },
      { status: 'Dalam Penanganan', time: '2026-11-21 11:00', catatan: 'Pengangkutan dimulai dengan 1 unit truk', user: 'Budi Santoso' },
      { status: 'Selesai', time: '2026-11-21 13:45', catatan: 'Area telah dibersihkan tuntas dan disemprot disinfektan.', user: 'Budi Santoso' }
    ]
  },
  {
    id: 6,
    kode: 'TH-2611-0006',
    user_id: 1,
    pelapor_nama: 'Mega Putri',
    kategori_id: 4,
    kategori_nama: 'Pohon Tumbang / RTH Rusak',
    tipe: 'lingkungan',
    kecamatan_id: 6,
    kecamatan_nama: 'Kemiling',
    volume: 'Besar (1 Truk)',
    deskripsi: 'Dahan pohon trembesi patah menghalangi trotoar dan kabel lampu penerangan jalan.',
    foto_url: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80',
    foto_sebelum: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80',
    foto_sesudah: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=800&q=80',
    latitude: -5.4070,
    longitude: 105.2195,
    alamat: 'Jl. Imam Bonjol Dekat Kemiling Permai',
    prioritas: 'Darurat',
    status: 'Selesai',
    petugas_id: 2,
    petugas_nama: 'Budi Santoso',
    created_at: '2026-11-20 16:00',
    timeline: [
      { status: 'Menunggu Verifikasi', time: '2026-11-20 16:00', catatan: 'Laporan warga dibuat', user: 'Mega' },
      { status: 'Terverifikasi', time: '2026-11-20 16:15', catatan: 'Verifikasi darurat', user: 'Admin' },
      { status: 'Ditugaskan', time: '2026-11-20 16:20', catatan: 'Tugaskan TRC DLH', user: 'Admin' },
      { status: 'Dalam Penanganan', time: '2026-11-20 16:45', catatan: 'Pemotongan dahan pohon dengan gergaji mesin', user: 'Budi Santoso' },
      { status: 'Selesai', time: '2026-11-20 18:30', catatan: 'Puing kayu telah diangkut ke TPA Bakung, trotoar bersih kembali.', user: 'Budi Santoso' }
    ]
  },
  {
    id: 7,
    kode: 'TH-2611-0007',
    user_id: 1,
    pelapor_nama: 'Bambang Irawan',
    kategori_id: 5,
    kategori_nama: 'Pembakaran Sampah Terbuka',
    tipe: 'lingkungan',
    kecamatan_id: 7,
    kecamatan_nama: 'Rajabasa',
    volume: 'Kecil (< 1 Gerobak)',
    deskripsi: 'Warga membakar sampah plastik dan ban bekas di belakang ruko, asap pekat masuk ke perumahan.',
    foto_url: 'https://images.unsplash.com/photo-1508873696983-2df5293cb325?auto=format&fit=crop&w=800&q=80',
    latitude: -5.3625,
    longitude: 105.2460,
    alamat: 'Jl. ZA Pagar Alam Gg. Rajabasa 3',
    prioritas: 'Tinggi',
    status: 'Kendala',
    petugas_id: 5,
    petugas_nama: 'Doni Pratama',
    created_at: '2026-11-22 17:00',
    timeline: [
      { status: 'Menunggu Verifikasi', time: '2026-11-22 17:00', catatan: 'Laporan masuk', user: 'Bambang' },
      { status: 'Terverifikasi', time: '2026-11-22 17:20', catatan: 'Laporan valid', user: 'Admin' },
      { status: 'Ditugaskan', time: '2026-11-22 17:30', catatan: 'Ditugaskan petugas terdekat', user: 'Admin' },
      { status: 'Kendala', time: '2026-11-22 18:15', catatan: 'Lahan pembakaran berada di dalam pagar terkunci pemilik tanah. Petugas telah berkoordinasi dengan RT setempat.', user: 'Doni Pratama' }
    ]
  },
  {
    id: 8,
    kode: 'TH-2611-0008',
    user_id: 1,
    pelapor_nama: 'Ilham Jaya',
    kategori_id: 1,
    kategori_nama: 'Tumpukan Sampah Liar',
    tipe: 'sampah',
    kecamatan_id: 8,
    kecamatan_nama: 'Panjang',
    volume: 'Besar (1 Truk)',
    deskripsi: 'Sampah plastik dan kemasan sisa bongkar muat menumpuk di tepi dermaga rakyat Panjang.',
    foto_url: 'https://images.unsplash.com/photo-1621451537084-482c73073a0f?auto=format&fit=crop&w=800&q=80',
    latitude: -5.4760,
    longitude: 105.3235,
    alamat: 'Kawasan Pesisir Pelabuhan Panjang, Jl. Yos Sudarso',
    prioritas: 'Tinggi',
    status: 'Menunggu Verifikasi',
    created_at: '2026-11-23 11:00',
    timeline: [
      { status: 'Menunggu Verifikasi', time: '2026-11-23 11:00', catatan: 'Laporan dibuat pelapor', user: 'Ilham' }
    ]
  },
  {
    id: 9,
    kode: 'TH-2611-0009',
    user_id: 1,
    pelapor_nama: 'Indah Kusuma',
    kategori_id: 1,
    kategori_nama: 'Tumpukan Sampah Liar',
    tipe: 'sampah',
    kecamatan_id: 1,
    kecamatan_nama: 'Tanjung Karang Pusat',
    volume: 'Kecil (< 1 Gerobak)',
    deskripsi: 'Foto tidak jelas dan alamat rumah pribadi tidak ada tumpukan sampah terlihat.',
    foto_url: 'https://images.unsplash.com/photo-1582408921715-18e7806365c1?auto=format&fit=crop&w=800&q=80',
    latitude: -5.4150,
    longitude: 105.2560,
    alamat: 'Jl. Cut Nyak Dien Gg. Anyelir',
    prioritas: 'Rendah',
    status: 'Ditolak',
    created_at: '2026-11-21 11:00',
    timeline: [
      { status: 'Menunggu Verifikasi', time: '2026-11-21 11:00', catatan: 'Laporan masuk', user: 'Indah' },
      { status: 'Ditolak', time: '2026-11-21 11:30', catatan: 'Ditolak: Foto blur dan tidak menampilkan tumpukan sampah di ruang publik.', user: 'Siti Rahma (Admin)' }
    ]
  },
  {
    id: 10,
    kode: 'TH-2611-0010',
    user_id: 1,
    pelapor_nama: 'Ahmad Fauzi',
    kategori_id: 2,
    kategori_nama: 'TPS Overload / Meluber',
    tipe: 'sampah',
    kecamatan_id: 1,
    kecamatan_nama: 'Tanjung Karang Pusat',
    volume: 'Besar (1 Truk)',
    deskripsi: 'Bak sampah TPS Gotong Royong penuh hingga meluber ke saluran got.',
    foto_url: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=800&q=80',
    foto_sebelum: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=800&q=80',
    foto_sesudah: 'https://images.unsplash.com/photo-1498084393753-b411b2d26b34?auto=format&fit=crop&w=800&q=80',
    latitude: -5.4190,
    longitude: 105.2590,
    alamat: 'Jl. Tulang Bawang, Gotong Royong',
    prioritas: 'Tinggi',
    status: 'Selesai',
    petugas_id: 2,
    petugas_nama: 'Budi Santoso',
    created_at: '2026-11-19 08:00',
    timeline: [
      { status: 'Menunggu Verifikasi', time: '2026-11-19 08:00', catatan: 'Laporan dibuat', user: 'Ahmad Fauzi' },
      { status: 'Terverifikasi', time: '2026-11-19 08:30', catatan: 'Terverifikasi oleh admin', user: 'Admin' },
      { status: 'Ditugaskan', time: '2026-11-19 08:45', catatan: 'Tugas diberikan ke Budi Santoso', user: 'Admin' },
      { status: 'Dalam Penanganan', time: '2026-11-19 09:30', catatan: 'Armada pengangkut tiba di TPS', user: 'Budi Santoso' },
      { status: 'Selesai', time: '2026-11-19 11:20', catatan: 'TPS dikosongkan dan area sekitarnya disapu bersih.', user: 'Budi Santoso' }
    ]
  }
];

export const initialEdukasi = [
  {
    id: 1,
    judul: 'Panduan Praktis Pilah Sampah dari Rumah Berdasarkan Kategori',
    kategori: 'Pilah Sampah',
    gambar_url: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=800&q=80',
    isi: 'Memilah sampah dari rumah tangga adalah langkah awal paling ampuh mengurangi beban TPA Bakung. Pisahkan sampah menjadi 3 kelompok utama: (1) Organik (sisa makanan, dedaunan), (2) Anorganik Bernilai Ekonomis (botol plastik, kardus, kaleng), dan (3) Residu / B3 (baterai, popok, tisu basah). Sampah anorganik bernilai dapat ditabung di Bank Sampah Tapis Hijau untuk menghasilkan saldo rupiah dan poin!'
  },
  {
    id: 2,
    judul: 'Mengenal Kode Daur Ulang Plastik: Mana yang Laku Dijual ke Bank Sampah?',
    kategori: 'Bank Sampah',
    gambar_url: 'https://images.unsplash.com/photo-1526951521990-620dc14c214b?auto=format&fit=crop&w=800&q=80',
    isi: 'Setiap botol atau wadah plastik memiliki logo segitiga dengan angka 1 sampai 7 di dasarnya. Kode 1 (PET/PETE) seperti botol air mineral bening memiliki nilai jual tertinggi di bank sampah. Kode 2 (HDPE) seperti botol sampo dan jerigen juga bernilai tinggi. Hindari mencampur plastik kotor dengan minyak atau sisa makanan agar harga jualnya maksimal.'
  },
  {
    id: 3,
    judul: 'Bahaya Membakar Sampah Plastik: Ancaman Senyawa Dioksin bagi Kesehatan',
    kategori: 'Kesehatan Lingkungan',
    gambar_url: 'https://images.unsplash.com/photo-1508873696983-2df5293cb325?auto=format&fit=crop&w=800&q=80',
    isi: 'Membakar sampah di pekarangan menghasilkan zat karsinogenik bernama dioksin dan furan. Zat ini tidak dapat diurai oleh tubuh dan dapat memicu kanker, gangguan pernapasan kronis (ISPA), serta merusak sistem kekebalan tubuh balita dan lansia. Laporkan pembakaran sampah terbuka di lingkungan Anda melalui aplikasi Tapis Hijau!'
  }
];

export const initialKuis = [
  {
    id: 1,
    konten_id: 1,
    pertanyaan: 'Jenis plastik manakah yang umumnya digunakan untuk botol air minum kemasan dan bernilai tinggi di Bank Sampah Tapis Hijau?',
    opsi: ['Plastik PVC (Kode 3)', 'Plastik PET / PETE (Kode 1)', 'Styrofoam PS (Kode 6)', 'Plastik Mika (Kode 7)'],
    jawaban_benar: 1,
    poin_hadiah: 50,
    penjelasan: 'Plastik PET (Polyethylene Terephthalate) berlabel kode 1 adalah jenis botol minuman bening yang paling mudah didaur ulang dan memiliki harga jual tinggi di Bank Sampah.'
  },
  {
    id: 2,
    konten_id: 2,
    pertanyaan: 'Apa yang harus dilakukan warga sebelum menyetorkan botol plastik ke bank sampah agar dihargai maksimal?',
    opsi: ['Mencuci bersih, melepas label plastik, dan memadatkan/meremukkan botol', 'Mencampurnya dengan sampah basah sisa dapur', 'Membakar sedikit bagian bawahnya', 'Mengisinya dengan air sabun'],
    jawaban_benar: 0,
    poin_hadiah: 50,
    penjelasan: 'Botol plastik yang bersih dari cairan manis dan dalam kondisi padat/remuk menghemat ruang pengangkutan dan dihargai standar grade A oleh mitra daur ulang.'
  },
  {
    id: 3,
    konten_id: 3,
    pertanyaan: 'Gas berbahaya apa yang terlepas ke udara saat sampah plastik dibakar secara terbuka di pekarangan?',
    opsi: ['Gas Oksigen murni', 'Senyawa Dioksin dan Furan', 'Gas Helium', 'Uap Air Minum'],
    jawaban_benar: 1,
    poin_hadiah: 50,
    penjelasan: 'Pembakaran plastik melepaskan gas dioksin yang bersifat racun mematikan dan dapat memicu kanker paru-paru.'
  }
];

export const initialNotifikasi = [
  { id: 1, user_id: 1, judul: 'Laporan TH-2611-0005 Telah Selesai Ditangani!', isi: 'Tim TRC DLH telah membersihkan tumpukan sampah di Jl. Ki Maja. Lihat bukti foto sesudah di timeline Anda.', dibaca: false, created_at: '2026-11-21 14:00' },
  { id: 2, user_id: 1, judul: 'Setoran Bank Sampah Berhasil Dicatat', isi: 'Anda mendapatkan tambahan saldo Rp 48.750 dan +75 Poin Tapis dari setoran 7.5 kg Minyak Jelantah.', dibaca: true, created_at: '2026-11-22 09:15' },
  { id: 3, user_id: 3, judul: 'Ada 2 Laporan Baru Masuk', isi: 'Laporan tumpukan sampah liar di Tj. Karang Pusat dan Panjang menunggu verifikasi Anda.', dibaca: false, created_at: '2026-11-23 11:05' }
];

