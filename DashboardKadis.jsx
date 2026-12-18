import React, { useState } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid
} from 'recharts';
import { StatCard } from '../components/StatCard';
import { initialKecamatan } from '../data/mockData';
import {
  TrendingUp,
  Award,
  CheckCircle2,
  Clock,
  Download,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';

const COLORS = ['#005C55', '#3B665F', '#D97706', '#EA580C', '#BA1A1A', '#7E22CE'];

export const DashboardKadis = ({ reports = [] }) => {
  const [periode, setPeriode] = useState('Bulan Ini');

  // Chart 1: Tren Laporan Masuk vs Selesai
  const trenData = [
    { tanggal: '19 Nov', Masuk: 12, Selesai: 10 },
    { tanggal: '20 Nov', Masuk: 18, Selesai: 16 },
    { tanggal: '21 Nov', Masuk: 14, Selesai: 15 },
    { tanggal: '22 Nov', Masuk: 22, Selesai: 19 },
    { tanggal: '23 Nov', Masuk: 15, Selesai: 12 }
  ];

  // Chart 2: Komposisi Kategori
  const kategoriMap = {};
  reports.forEach(r => {
    kategoriMap[r.kategori_nama] = (kategoriMap[r.kategori_nama] || 0) + 1;
  });
  const kategoriData = Object.keys(kategoriMap).map(key => ({
    name: key,
    value: kategoriMap[key]
  }));

  // Chart 3: Laporan per Kecamatan
  const kecamatanData = initialKecamatan.map(k => {
    const total = reports.filter(r => r.kecamatan_id === k.id).length;
    const selesai = reports.filter(r => r.kecamatan_id === k.id && r.status === 'Selesai').length;
    return {
      name: k.nama.replace('Tanjung Karang', 'Tj. Karang').replace('Teluk Betung', 'Tb.'),
      Total: total,
      Selesai: selesai
    };
  });

  // Chart 4: Bank Sampah per Jenis
  const bankSampahData = [
    { jenis: 'Botol Plastik PET', kg: 142.5 },
    { jenis: 'Kardus & Kertas', kg: 210.0 },
    { jenis: 'Minyak Jelantah', kg: 85.0 },
    { jenis: 'Kaleng Logam', kg: 64.0 },
    { jenis: 'Kaca Beling', kg: 38.0 }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold text-primary">Dinas Lingkungan Hidup Kota Bandar Lampung</span>
          <h2 className="text-2xl font-bold text-on-surface">Executive Analytics & Indeks Kebersihan</h2>
          <p className="text-xs text-on-surface-muted mt-0.5">Analisis performa penyelesaian aduan publik dan capaian bank sampah kota</p>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={periode}
            onChange={(e) => setPeriode(e.target.value)}
            className="bg-white border border-slate-200 text-xs font-semibold text-slate-700 px-3 py-2 rounded-xl focus:outline-none"
          >
            <option value="Hari Ini">Hari Ini</option>
            <option value="Minggu Ini">Minggu Ini</option>
            <option value="Bulan Ini">Bulan Ini (November 2026)</option>
          </select>
          <button
            onClick={() => alert('Fitur Ekspor Laporan Rekapitulasi Eksekutif (PDF/CSV) disimulasikan sukses!')}
            className="flex items-center gap-1.5 bg-primary text-white px-3.5 py-2 rounded-xl text-xs font-bold hover:bg-primary-container transition-colors"
          >
            <Download className="w-4 h-4" />
            Ekspor Laporan
          </button>
        </div>
      </div>

      {/* KPI Highlight */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Kecepatan Respon Rata-Rata"
          value="45"
          unit="Menit"
          icon={Clock}
          change="-18%"
          note="Dari target ≤ 60 menit"
        />
        <StatCard
          title="Target Selesai Laporan"
          value="87.5%"
          icon={CheckCircle2}
          change="+2.5%"
          note="Melebihi target KPI (85%)"
        />
        <StatCard
          title="Sampah Tertabung"
          value="539.5"
          unit="Kg"
          icon={Award}
          change="+34 kg"
          note="Dari 8 Bank Sampah Aktif"
        />
        <StatCard
          title="Indeks Rata-Rata Kota"
          value="79.4"
          unit="/100"
          icon={ShieldCheck}
          note="Kategori Baik (DLH Metric)"
        />
      </div>

      {/* 4 RECHARTS GRAPHS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Grafik 1: Tren Masuk vs Selesai */}
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-soft">
          <h3 className="font-bold text-sm text-on-surface mb-1">Tren Laporan Masuk vs Laporan Selesai</h3>
          <p className="text-xs text-on-surface-muted mb-4">Evaluasi volume aduan dan kemampuan regu lapangan menyelesaikan target harian</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trenData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F2F3FF" />
                <XAxis dataKey="tanggal" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Line type="monotone" dataKey="Masuk" stroke="#BA1A1A" strokeWidth={2.5} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="Selesai" stroke="#005C55" strokeWidth={2.5} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Grafik 2: Komposisi Kategori Laporan */}
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-soft">
          <h3 className="font-bold text-sm text-on-surface mb-1">Distribusi Jenis Masalah Lingkungan</h3>
          <p className="text-xs text-on-surface-muted mb-4">Proporsi keluhan berdasarkan kategori aduan warga</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={kategoriData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {kategoriData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Grafik 3: Laporan per Kecamatan */}
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-soft">
          <h3 className="font-bold text-sm text-on-surface mb-1">Sebaran Aduan per Kecamatan</h3>
          <p className="text-xs text-on-surface-muted mb-4">Perbandingan beban masalah kebersihan di tiap wilayah kota</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={kecamatanData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F2F3FF" />
                <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="Total" fill="#3B665F" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Selesai" fill="#005C55" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Grafik 4: Setoran Bank Sampah per Jenis (Kg) */}
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-soft">
          <h3 className="font-bold text-sm text-on-surface mb-1">Akumulasi Sampah Terpilah Bank Sampah (Kg)</h3>
          <p className="text-xs text-on-surface-muted mb-4">Komposisi sampah tereduksi bernilai ekonomis yang tidak masuk ke TPA Bakung</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={bankSampahData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#F2F3FF" />
                <XAxis type="number" tick={{ fontSize: 11 }} unit=" kg" />
                <YAxis dataKey="jenis" type="category" tick={{ fontSize: 10 }} width={110} />
                <Tooltip />
                <Bar dataKey="kg" fill="#D97706" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Tabel Indeks Skor Kebersihan Kecamatan */}
      <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-soft">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-bold text-base text-on-surface">Peringkat Skor Kebersihan & Lingkungan Kecamatan</h3>
            <p className="text-xs text-on-surface-muted">
              Formula: 100 − (0.5 × Laporan Aktif/Populasi) − (0.3 × Durasi Selesai) − (0.2 × Defisit RTH)
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-surface-container-low/70 text-on-surface-muted font-bold uppercase text-[10px] tracking-wider">
              <tr>
                <th className="py-2.5 px-3 rounded-l-xl">Peringkat</th>
                <th className="py-2.5 px-3">Kecamatan</th>
                <th className="py-2.5 px-3">Cakupan RTH</th>
                <th className="py-2.5 px-3">Laporan Aktif</th>
                <th className="py-2.5 px-3">Skor Lingkungan</th>
                <th className="py-2.5 px-3 rounded-r-xl">Status Kelayakan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[...initialKecamatan]
                .sort((a, b) => b.skor_lingkungan - a.skor_lingkungan)
                .map((kec, idx) => (
                  <tr key={kec.id} className="hover:bg-slate-50">
                    <td className="py-3 px-3 font-bold text-slate-500">#{idx + 1}</td>
                    <td className="py-3 px-3 font-bold text-on-surface">{kec.nama}</td>
                    <td className="py-3 px-3">{kec.rth_persen}%</td>
                    <td className="py-3 px-3">
                      <span className="font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">
                        {reports.filter(r => r.kecamatan_id === kec.id && r.status !== 'Selesai').length} Laporan
                      </span>
                    </td>
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-primary">{kec.skor_lingkungan}</span>
                        <div className="w-20 bg-slate-100 h-2 rounded-full overflow-hidden">
                          <div
                            className="bg-primary h-full rounded-full"
                            style={{ width: `${kec.skor_lingkungan}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-3">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        kec.skor_lingkungan >= 85
                          ? 'bg-emerald-50 text-emerald-700'
                          : kec.skor_lingkungan >= 75
                          ? 'bg-sky-50 text-sky-700'
                          : 'bg-rose-50 text-rose-700'
                      }`}>
                        {kec.skor_lingkungan >= 85 ? 'Sangat Bersih' : kec.skor_lingkungan >= 75 ? 'Bersih & Terkendali' : 'Perlu Perhatian'}
                      </span>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

