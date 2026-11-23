// API Client with automatic local storage fallback for standalone demo mode
import {
  initialReports,
  initialUsers,
  initialKecamatan,
  initialKategori,
  initialJenisSampah,
  initialFasilitas,
  initialEdukasi,
  initialKuis
} from '../data/mockData';

const BASE_URL = '/api';

// Initialize localStorage if empty
const getLocalData = (key, defaultVal) => {
  try {
    const data = localStorage.getItem(`tapis_${key}`);
    return data ? JSON.parse(data) : defaultVal;
  } catch (e) {
    return defaultVal;
  }
};

const setLocalData = (key, val) => {
  try {
    localStorage.setItem(`tapis_${key}`, JSON.stringify(val));
  } catch (e) {}
};

export const api = {
  // Laporan
  async getReports(params = {}) {
    try {
      const query = new URLSearchParams(params).toString();
      const res = await fetch(`${BASE_URL}/laporan?${query}`);
      if (res.ok) {
        const json = await res.json();
        return json.data;
      }
    } catch (e) {}

    // Fallback Local
    let reports = getLocalData('reports', initialReports);
    if (params.status && params.status !== 'Semua') {
      reports = reports.filter(r => r.status === params.status);
    }
    if (params.user_id) {
      reports = reports.filter(r => r.user_id === parseInt(params.user_id));
    }
    return reports;
  },

  async createReport(reportData) {
    try {
      const res = await fetch(`${BASE_URL}/laporan`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(reportData)
      });
      if (res.ok) {
        const json = await res.json();
        return json.data;
      }
    } catch (e) {}

    // Fallback Local
    const reports = getLocalData('reports', initialReports);
    const now = new Date();
    const kode = `TH-2611-${String(reports.length + 1).padStart(4, '0')}`;
    const newReport = {
      id: Date.now(),
      kode,
      user_id: reportData.user_id || 1,
      pelapor_nama: reportData.pelapor_nama || 'Warga',
      kategori_id: reportData.kategori_id,
      kategori_nama: reportData.kategori_nama || 'Sampah Liar',
      tipe: 'sampah',
      kecamatan_id: reportData.kecamatan_id || 1,
      kecamatan_nama: reportData.kecamatan_nama || 'Tanjung Karang Pusat',
      volume: reportData.volume || 'Sedang',
      deskripsi: reportData.deskripsi || '',
      foto_url: reportData.foto_url,
      latitude: reportData.latitude || -5.4131,
      longitude: reportData.longitude || 105.2575,
      alamat: reportData.alamat || 'Bandar Lampung',
      prioritas: reportData.prioritas || 'Normal',
      status: 'Menunggu Verifikasi',
      created_at: now.toISOString().replace('T', ' ').slice(0, 16),
      timeline: [
        { status: 'Menunggu Verifikasi', time: now.toISOString().replace('T', ' ').slice(0, 16), catatan: 'Laporan dikirim', user: reportData.pelapor_nama }
      ]
    };
    const updated = [newReport, ...reports];
    setLocalData('reports', updated);
    return newReport;
  },

  async verifyReport(id, status, catatan, admin_nama) {
    try {
      const res = await fetch(`${BASE_URL}/laporan/${id}/verifikasi`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, catatan, admin_nama })
      });
      if (res.ok) {
        const json = await res.json();
        return json.data;
      }
    } catch (e) {}

    // Fallback
    const reports = getLocalData('reports', initialReports);
    const item = reports.find(r => r.id === id);
    if (item) {
      item.status = status;
      item.timeline.push({
        status,
        time: new Date().toISOString().replace('T', ' ').slice(0, 16),
        catatan: catatan || (status === 'Terverifikasi' ? 'Laporan valid' : 'Ditolak'),
        user: admin_nama || 'Admin DLH'
      });
      setLocalData('reports', [...reports]);
      return item;
    }
  },

  async assignReport(id, petugas_id, tenggat, prioritas, catatan, admin_nama) {
    try {
      const res = await fetch(`${BASE_URL}/laporan/${id}/tugaskan`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ petugas_id, tenggat, prioritas, catatan, admin_nama })
      });
      if (res.ok) {
        const json = await res.json();
        return json.data;
      }
    } catch (e) {}

    // Fallback
    const reports = getLocalData('reports', initialReports);
    const users = getLocalData('users', initialUsers);
    const item = reports.find(r => r.id === id);
    const petugas = users.find(u => u.id === parseInt(petugas_id));
    if (item) {
      item.status = 'Ditugaskan';
      item.petugas_id = petugas ? petugas.id : 2;
      item.petugas_nama = petugas ? petugas.nama : 'Budi Santoso';
      item.tenggat = tenggat;
      if (prioritas) item.prioritas = prioritas;
      item.timeline.push({
        status: 'Ditugaskan',
        time: new Date().toISOString().replace('T', ' ').slice(0, 16),
        catatan: catatan || `Ditugaskan ke ${item.petugas_nama}`,
        user: admin_nama || 'Admin DLH'
      });
      setLocalData('reports', [...reports]);
      return item;
    }
  },

  async handleReportTask(id, aksi, data = {}) {
    try {
      const res = await fetch(`${BASE_URL}/laporan/${id}/tangani`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ aksi, ...data })
      });
      if (res.ok) {
        const json = await res.json();
        return json.data;
      }
    } catch (e) {}

    // Fallback
    const reports = getLocalData('reports', initialReports);
    const item = reports.find(r => r.id === id);
    if (item) {
      const now = new Date().toISOString().replace('T', ' ').slice(0, 16);
      if (aksi === 'mulai') {
        item.status = 'Dalam Penanganan';
        if (data.foto_sebelum) item.foto_sebelum = data.foto_sebelum;
        item.timeline.push({ status: 'Dalam Penanganan', time: now, catatan: data.catatan || 'Mulai penanganan', user: data.petugas_nama });
      } else if (aksi === 'selesai') {
        item.status = 'Selesai';
        if (data.foto_sesudah) item.foto_sesudah = data.foto_sesudah;
        item.timeline.push({ status: 'Selesai', time: now, catatan: data.catatan || 'Pembersihan tuntas', user: data.petugas_nama });
      } else if (aksi === 'kendala') {
        item.status = 'Kendala';
        item.timeline.push({ status: 'Kendala', time: now, catatan: data.catatan || 'Ada kendala', user: data.petugas_nama });
      }
      setLocalData('reports', [...reports]);
      return item;
    }
  },

  // Bank Sampah
  async depositWaste(userId, jenisId, beratKg) {
    try {
      const res = await fetch(`${BASE_URL}/bank-sampah/setoran`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_id: userId, jenis_sampah_id: jenisId, berat_kg: beratKg })
      });
      if (res.ok) return await res.json();
    } catch (e) {}

    const jenis = initialJenisSampah.find(j => j.id === parseInt(jenisId)) || initialJenisSampah[0];
    const nilaiRupiah = beratKg * jenis.harga_per_kg;
    const poin = Math.round(beratKg * jenis.poin_per_kg);
    return {
      success: true,
      setoran: {
        id: Date.now(),
        jenis_nama: jenis.nama,
        berat_kg: beratKg,
        nilai_rupiah: nilaiRupiah,
        poin,
        tanggal: new Date().toISOString().replace('T', ' ').slice(0, 16)
      }
    };
  }
};

