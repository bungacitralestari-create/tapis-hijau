import express from 'express';
import cors from 'cors';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import {
  initialRoles,
  initialKecamatan,
  initialUsers,
  initialKategori,
  initialJenisSampah,
  initialFasilitas,
  initialNasabah,
  initialSetoran,
  initialReports,
  initialEdukasi,
  initialKuis,
  initialNotifikasi
} from './data/seedData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Setup Multer upload
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `tapis-${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`);
  }
});
const upload = multer({ storage });

app.use('/uploads', express.static(uploadDir));

// In-Memory Database store initialized from seeds
let db = {
  roles: [...initialRoles],
  kecamatan: [...initialKecamatan],
  users: [...initialUsers],
  kategori: [...initialKategori],
  jenisSampah: [...initialJenisSampah],
  fasilitas: [...initialFasilitas],
  nasabah: [...initialNasabah],
  setoran: [...initialSetoran],
  reports: [...initialReports],
  edukasi: [...initialEdukasi],
  kuis: [...initialKuis],
  notifikasi: [...initialNotifikasi]
};

// =============================================================================
// AUTH ROUTES
// =============================================================================

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const user = db.users.find(u => u.email.toLowerCase() === (email || '').toLowerCase());
  
  if (!user) {
    return res.status(401).json({ success: false, message: 'Email tidak ditemukan di sistem.' });
  }

  // Simulates JWT for civic demo
  const token = `token-tapis-${user.id}-${Date.now()}`;
  return res.json({
    success: true,
    message: 'Login berhasil',
    token,
    user
  });
});

app.post('/api/auth/register', (req, res) => {
  const { nama, email, no_hp, kecamatan_id } = req.body;
  if (!nama || !email) {
    return res.status(400).json({ success: false, message: 'Nama dan email wajib diisi.' });
  }

  const existing = db.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (existing) {
    return res.status(400).json({ success: false, message: 'Email sudah terdaftar.' });
  }

  const newUser = {
    id: db.users.length + 1,
    nama,
    email,
    no_hp: no_hp || '',
    role_id: 1, // Default Warga
    role_name: 'Warga',
    kecamatan_id: parseInt(kecamatan_id) || 1,
    poin: 50 // Welcome bonus
  };

  db.users.push(newUser);

  // Auto create Nasabah account
  const newNasabah = {
    id: db.nasabah.length + 1,
    user_id: newUser.id,
    nama: newUser.nama,
    saldo_rupiah: 0,
    total_poin: 50,
    no_rekening: `BS-TKP-${Math.floor(1000 + Math.random() * 9000)}`
  };
  db.nasabah.push(newNasabah);

  return res.json({
    success: true,
    message: 'Registrasi berhasil',
    user: newUser,
    token: `token-tapis-${newUser.id}-${Date.now()}`
  });
});

app.get('/api/auth/users', (req, res) => {
  const { role_id } = req.query;
  let results = db.users;
  if (role_id) {
    results = results.filter(u => u.role_id === parseInt(role_id));
  }
  res.json({ success: true, data: results });
});

// =============================================================================
// LAPORAN ROUTES
// =============================================================================

app.get('/api/laporan', (req, res) => {
  const { status, kategori_id, kecamatan_id, user_id, search } = req.query;
  let data = [...db.reports];

  if (status && status !== 'Semua') {
    data = data.filter(r => r.status === status);
  }
  if (kategori_id) {
    data = data.filter(r => r.kategori_id === parseInt(kategori_id));
  }
  if (kecamatan_id) {
    data = data.filter(r => r.kecamatan_id === parseInt(kecamatan_id));
  }
  if (user_id) {
    data = data.filter(r => r.user_id === parseInt(user_id));
  }
  if (search) {
    const q = search.toLowerCase();
    data = data.filter(r => 
      r.kode.toLowerCase().includes(q) ||
      r.alamat.toLowerCase().includes(q) ||
      r.deskripsi.toLowerCase().includes(q)
    );
  }

  // Sort latest first
  data.sort((a, b) => b.id - a.id);
  res.json({ success: true, data });
});

app.get('/api/laporan/:id', (req, res) => {
  const item = db.reports.find(r => r.id === parseInt(req.params.id) || r.kode === req.params.id);
  if (!item) {
    return res.status(404).json({ success: false, message: 'Laporan tidak ditemukan.' });
  }
  res.json({ success: true, data: item });
});

app.post('/api/laporan', (req, res) => {
  const {
    user_id,
    kategori_id,
    kecamatan_id,
    volume,
    deskripsi,
    foto_url,
    latitude,
    longitude,
    alamat,
    prioritas
  } = req.body;

  const now = new Date();
  const yearMonth = `${String(now.getFullYear()).slice(-2)}${String(now.getMonth() + 1).padStart(2, '0')}`;
  const countThisMonth = db.reports.length + 1;
  const kode = `TH-${yearMonth}-${String(countThisMonth).padStart(4, '0')}`;

  const kat = db.kategori.find(k => k.id === parseInt(kategori_id)) || db.kategori[0];
  const kec = db.kecamatan.find(k => k.id === parseInt(kecamatan_id)) || db.kecamatan[0];
  const pelapor = db.users.find(u => u.id === parseInt(user_id)) || db.users[0];

  const newReport = {
    id: db.reports.length + 1,
    kode,
    user_id: pelapor.id,
    pelapor_nama: pelapor.nama,
    kategori_id: kat.id,
    kategori_nama: kat.nama,
    tipe: kat.tipe,
    kecamatan_id: kec.id,
    kecamatan_nama: kec.nama,
    volume: volume || 'Sedang (3-5 Gerobak)',
    deskripsi: deskripsi || '',
    foto_url: foto_url || 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=800&q=80',
    latitude: parseFloat(latitude) || kec.lat,
    longitude: parseFloat(longitude) || kec.lng,
    alamat: alamat || `Kec. ${kec.nama}, Kota Bandar Lampung`,
    prioritas: prioritas || 'Normal',
    status: 'Menunggu Verifikasi',
    created_at: now.toISOString().replace('T', ' ').slice(0, 16),
    timeline: [
      {
        status: 'Menunggu Verifikasi',
        time: now.toISOString().replace('T', ' ').slice(0, 16),
        catatan: 'Laporan dibuat oleh warga',
        user: pelapor.nama
      }
    ]
  };

  db.reports.unshift(newReport);

  // Tambahkan notifikasi ke Admin
  db.notifikasi.unshift({
    id: db.notifikasi.length + 1,
    user_id: 3, // Admin
    judul: `Laporan Baru Masuk [${kode}]`,
    isi: `${pelapor.nama} melaporkan ${kat.nama} di ${kec.nama}.`,
    dibaca: false,
    created_at: now.toISOString().replace('T', ' ').slice(0, 16)
  });

  res.json({ success: true, message: 'Laporan berhasil dibuat', data: newReport });
});

// Verifikasi Admin (Terverifikasi atau Ditolak)
app.post('/api/laporan/:id/verifikasi', (req, res) => {
  const { status, catatan, admin_nama } = req.body;
  const report = db.reports.find(r => r.id === parseInt(req.params.id));
  if (!report) {
    return res.status(404).json({ success: false, message: 'Laporan tidak ditemukan' });
  }

  const now = new Date().toISOString().replace('T', ' ').slice(0, 16);
  report.status = status; // 'Terverifikasi' atau 'Ditolak'
  report.timeline.push({
    status,
    time: now,
    catatan: catatan || (status === 'Terverifikasi' ? 'Laporan valid dan disetujui untuk ditindaklanjuti' : 'Laporan tidak memenuhi kriteria'),
    user: admin_nama || 'Admin DLH'
  });

  // Notifikasi ke Pelapor
  db.notifikasi.unshift({
    id: db.notifikasi.length + 1,
    user_id: report.user_id,
    judul: `Status Laporan [${report.kode}]: ${status}`,
    isi: catatan || `Laporan Anda telah ${status.toLowerCase()} oleh Dinas Lingkungan Hidup.`,
    dibaca: false,
    created_at: now
  });

  res.json({ success: true, message: `Laporan berhasil diupdate ke ${status}`, data: report });
});

// Penugasan Petugas oleh Admin
app.post('/api/laporan/:id/tugaskan', (req, res) => {
  const { petugas_id, tenggat, prioritas, catatan, admin_nama } = req.body;
  const report = db.reports.find(r => r.id === parseInt(req.params.id));
  if (!report) {
    return res.status(404).json({ success: false, message: 'Laporan tidak ditemukan' });
  }

  const petugas = db.users.find(u => u.id === parseInt(petugas_id));
  const now = new Date().toISOString().replace('T', ' ').slice(0, 16);

  report.status = 'Ditugaskan';
  report.petugas_id = petugas ? petugas.id : null;
  report.petugas_nama = petugas ? petugas.nama : 'Petugas Lapangan DLH';
  if (tenggat) report.tenggat = tenggat;
  if (prioritas) report.prioritas = prioritas;

  report.timeline.push({
    status: 'Ditugaskan',
    time: now,
    catatan: catatan || `Ditugaskan kepada ${report.petugas_nama}. Tenggat: ${tenggat || 'Hari ini'}`,
    user: admin_nama || 'Admin DLH'
  });

  // Notifikasi ke Petugas
  if (petugas) {
    db.notifikasi.unshift({
      id: db.notifikasi.length + 1,
      user_id: petugas.id,
      judul: `Penugasan Baru [${report.kode}]`,
      isi: `Anda ditugaskan menangani ${report.kategori_nama} di ${report.alamat}.`,
      dibaca: false,
      created_at: now
    });
  }

  res.json({ success: true, message: 'Penugasan berhasil disimpan', data: report });
});

// Petugas Lapangan: Mulai Penanganan atau Selesai
app.post('/api/laporan/:id/tangani', (req, res) => {
  const { aksi, foto_sebelum, foto_sesudah, catatan, petugas_nama } = req.body;
  const report = db.reports.find(r => r.id === parseInt(req.params.id));
  if (!report) {
    return res.status(404).json({ success: false, message: 'Laporan tidak ditemukan' });
  }

  const now = new Date().toISOString().replace('T', ' ').slice(0, 16);

  if (aksi === 'mulai') {
    report.status = 'Dalam Penanganan';
    if (foto_sebelum) report.foto_sebelum = foto_sebelum;
    report.timeline.push({
      status: 'Dalam Penanganan',
      time: now,
      catatan: catatan || 'Petugas telah berada di lokasi dan mulai pembersihan.',
      user: petugas_nama || report.petugas_nama || 'Petugas Lapangan'
    });
  } else if (aksi === 'selesai') {
    report.status = 'Selesai';
    if (foto_sesudah) report.foto_sesudah = foto_sesudah;
    report.timeline.push({
      status: 'Selesai',
      time: now,
      catatan: catatan || 'Pembersihan tuntas. Lokasi telah bersih dan sampah diangkut ke TPA.',
      user: petugas_nama || report.petugas_nama || 'Petugas Lapangan'
    });

    // Beri poin ke pelapor atas laporannya yang valid & selesai (+20 poin)
    const pelapor = db.users.find(u => u.id === report.user_id);
    if (pelapor) {
      pelapor.poin = (pelapor.poin || 0) + 20;
    }

    // Notifikasi ke Pelapor
    db.notifikasi.unshift({
      id: db.notifikasi.length + 1,
      user_id: report.user_id,
      judul: `Laporan Anda [${report.kode}] Selesai Ditangani!`,
      isi: `Lokasi telah dibersihkan oleh petugas. Anda mendapatkan reward +20 Poin Tapis!`,
      dibaca: false,
      created_at: now
    });
  } else if (aksi === 'kendala') {
    report.status = 'Kendala';
    report.timeline.push({
      status: 'Kendala',
      time: now,
      catatan: catatan || 'Terdapat kendala operasional di lapangan.',
      user: petugas_nama || report.petugas_nama || 'Petugas Lapangan'
    });
  }

  res.json({ success: true, message: 'Status laporan diperbarui', data: report });
});

// =============================================================================
// FASILITAS & KECAMATAN (GIS DATA)
// =============================================================================

app.get('/api/fasilitas', (req, res) => {
  res.json({ success: true, data: db.fasilitas });
});

app.get('/api/kecamatan', (req, res) => {
  // Hitung skor dinamis per kecamatan berdasarkan laporan aktif
  const kecamatanWithStats = db.kecamatan.map(kec => {
    const laporanAktif = db.reports.filter(r => r.kecamatan_id === kec.id && r.status !== 'Selesai' && r.status !== 'Ditolak').length;
    // Formula PRD: Skor = 100 - (0.5 * laporan_aktif) - (0.2 * kekurangan_rth)
    const calculatedScore = Math.max(50, Math.min(100, Math.round((100 - (laporanAktif * 3.5) - ((30 - kec.rth_persen) * 0.4)) * 10) / 10));
    return {
      ...kec,
      laporan_aktif: laporanAktif,
      skor_lingkungan: calculatedScore
    };
  });

  res.json({ success: true, data: kecamatanWithStats });
});

// =============================================================================
// BANK SAMPAH DIGITAL
// =============================================================================

app.get('/api/bank-sampah/jenis', (req, res) => {
  res.json({ success: true, data: db.jenisSampah });
});

app.get('/api/bank-sampah/nasabah/:userId', (req, res) => {
  const userId = parseInt(req.params.userId);
  let nasabah = db.nasabah.find(n => n.user_id === userId);
  
  if (!nasabah) {
    const user = db.users.find(u => u.id === userId);
    nasabah = {
      id: db.nasabah.length + 1,
      user_id: userId,
      nama: user ? user.nama : 'Nasabah Warga',
      saldo_rupiah: 0,
      total_poin: user ? user.poin : 0,
      no_rekening: `BS-TKP-${Math.floor(1000 + Math.random() * 9000)}`
    };
    db.nasabah.push(nasabah);
  }

  const riwayat = db.setoran.filter(s => s.user_id === userId);
  res.json({ success: true, nasabah, riwayat });
});

app.post('/api/bank-sampah/setoran', (req, res) => {
  const { user_id, jenis_sampah_id, berat_kg, dicatat_oleh_id } = req.body;
  const user = db.users.find(u => u.id === parseInt(user_id));
  const jenis = db.jenisSampah.find(j => j.id === parseInt(jenis_sampah_id));
  const berat = parseFloat(berat_kg) || 0;

  if (!user || !jenis || berat <= 0) {
    return res.status(400).json({ success: false, message: 'Data setoran tidak valid' });
  }

  let nasabah = db.nasabah.find(n => n.user_id === user.id);
  if (!nasabah) {
    nasabah = {
      id: db.nasabah.length + 1,
      user_id: user.id,
      nama: user.nama,
      saldo_rupiah: 0,
      total_poin: user.poin || 0,
      no_rekening: `BS-TKP-${Math.floor(1000 + Math.random() * 9000)}`
    };
    db.nasabah.push(nasabah);
  }

  const nilaiRupiah = berat * jenis.harga_per_kg;
  const poinDiperoleh = Math.round(berat * jenis.poin_per_kg);

  nasabah.saldo_rupiah += nilaiRupiah;
  nasabah.total_poin += poinDiperoleh;
  user.poin = (user.poin || 0) + poinDiperoleh;

  const now = new Date().toISOString().replace('T', ' ').slice(0, 16);
  const newSetoran = {
    id: db.setoran.length + 1,
    nasabah_id: nasabah.id,
    user_id: user.id,
    jenis_sampah_id: jenis.id,
    jenis_nama: jenis.nama,
    berat_kg: berat,
    nilai_rupiah: nilaiRupiah,
    poin: poinDiperoleh,
    dicatat_oleh: dicatat_oleh_id || 3,
    tanggal: now
  };

  db.setoran.unshift(newSetoran);

  // Notifikasi ke warga
  db.notifikasi.unshift({
    id: db.notifikasi.length + 1,
    user_id: user.id,
    judul: `Setoran Bank Sampah: +Rp ${nilaiRupiah.toLocaleString('id-ID')}`,
    isi: `Setoran ${berat} kg ${jenis.nama} berhasil dicatat. Saldo bertambah Rp ${nilaiRupiah.toLocaleString('id-ID')} & +${poinDiperoleh} Poin.`,
    dibaca: false,
    created_at: now
  });

  res.json({
    success: true,
    message: 'Setoran sampah berhasil disimpan',
    setoran: newSetoran,
    nasabah
  });
});

// =============================================================================
// EDUKASI & KUIS
// =============================================================================

app.get('/api/edukasi', (req, res) => {
  res.json({ success: true, data: db.edukasi });
});

app.get('/api/kuis', (req, res) => {
  // Hide correct answer from questions endpoint
  const publicKuis = db.kuis.map(({ jawaban_benar, ...rest }) => rest);
  res.json({ success: true, data: publicKuis });
});

app.post('/api/kuis/jawab', (req, res) => {
  const { kuis_id, jawaban_user, user_id } = req.body;
  const kuisItem = db.kuis.find(k => k.id === parseInt(kuis_id));

  if (!kuisItem) {
    return res.status(404).json({ success: false, message: 'Soal kuis tidak ditemukan' });
  }

  const isCorrect = kuisItem.jawaban_benar === parseInt(jawaban_user);
  let poinEarned = 0;

  if (isCorrect && user_id) {
    const user = db.users.find(u => u.id === parseInt(user_id));
    if (user) {
      poinEarned = kuisItem.poin_hadiah || 50;
      user.poin = (user.poin || 0) + poinEarned;
    }
  }

  res.json({
    success: true,
    benar: isCorrect,
    jawaban_benar_index: kuisItem.jawaban_benar,
    penjelasan: kuisItem.penjelasan,
    poin_earned: poinEarned
  });
});

// =============================================================================
// STATISTIK (DASHBOARD & KEPALA DINAS)
// =============================================================================

app.get('/api/statistik/dashboard', (req, res) => {
  const totalLaporan = db.reports.length;
  const laporanSelesai = db.reports.filter(r => r.status === 'Selesai').length;
  const dalamPenanganan = db.reports.filter(r => r.status === 'Dalam Penanganan' || r.status === 'Ditugaskan').length;
  const menungguVerifikasi = db.reports.filter(r => r.status === 'Menunggu Verifikasi').length;
  const totalKgSampah = db.setoran.reduce((acc, curr) => acc + curr.berat_kg, 0);

  res.json({
    success: true,
    stats: {
      total_laporan: totalLaporan,
      laporan_selesai: laporanSelesai,
      dalam_penanganan: dalamPenanganan,
      menunggu_verifikasi: menungguVerifikasi,
      total_kg_terpilah: Math.round(totalKgSampah * 10) / 10,
      persen_selesai: totalLaporan > 0 ? Math.round((laporanSelesai / totalLaporan) * 100) : 0
    }
  });
});

app.get('/api/statistik/kadis', (req, res) => {
  // 1. Tren Laporan Masuk vs Selesai (5 Hari Terakhir)
  const trenData = [
    { tanggal: '19 Nov', masuk: 12, selesai: 10 },
    { tanggal: '20 Nov', masuk: 18, selesai: 16 },
    { tanggal: '21 Nov', masuk: 14, selesai: 15 },
    { tanggal: '22 Nov', masuk: 22, selesai: 19 },
    { tanggal: '23 Nov', masuk: 15, selesai: 12 }
  ];

  // 2. Komposisi Kategori Laporan
  const kategoriMap = {};
  db.reports.forEach(r => {
    kategoriMap[r.kategori_nama] = (kategoriMap[r.kategori_nama] || 0) + 1;
  });
  const kategoriData = Object.keys(kategoriMap).map(key => ({
    name: key,
    value: kategoriMap[key]
  }));

  // 3. Laporan per Kecamatan
  const kecamatanData = db.kecamatan.map(k => {
    const total = db.reports.filter(r => r.kecamatan_id === k.id).length;
    const selesai = db.reports.filter(r => r.kecamatan_id === k.id && r.status === 'Selesai').length;
    return {
      nama: k.nama.replace('Tanjung Karang', 'Tj. Karang').replace('Teluk Betung', 'Tb.'),
      total,
      selesai
    };
  });

  // 4. Berat Setoran Bank Sampah per Jenis (kg)
  const wasteMap = {};
  db.setoran.forEach(s => {
    wasteMap[s.jenis_nama] = (wasteMap[s.jenis_nama] || 0) + s.berat_kg;
  });
  const bankSampahData = Object.keys(wasteMap).map(key => ({
    jenis: key.split(' ')[0] + ' ' + (key.split(' ')[1] || ''),
    kg: Math.round(wasteMap[key] * 10) / 10
  }));

  res.json({
    success: true,
    data: {
      trenData,
      kategoriData,
      kecamatanData,
      bankSampahData
    }
  });
});

// =============================================================================
// NOTIFIKASI
// =============================================================================

app.get('/api/notifikasi/:userId', (req, res) => {
  const userId = parseInt(req.params.userId);
  const userNotifications = db.notifikasi.filter(n => n.user_id === userId);
  res.json({ success: true, data: userNotifications });
});

app.post('/api/notifikasi/:id/baca', (req, res) => {
  const notif = db.notifikasi.find(n => n.id === parseInt(req.params.id));
  if (notif) notif.dibaca = true;
  res.json({ success: true, message: 'Ditandai sudah dibaca' });
});

// File upload handler
app.post('/api/upload', upload.single('photo'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: 'Tidak ada file diunggah' });
  }
  const fileUrl = `/uploads/${req.file.filename}`;
  res.json({ success: true, url: fileUrl });
});

app.listen(PORT, () => {
  console.log(`[Tapis Hijau API] Backend aktif di port http://localhost:${PORT}`);
});

