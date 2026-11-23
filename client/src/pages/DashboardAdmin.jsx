import React, { useState } from 'react';
import { StatCard } from '../components/StatCard';
import { StatusBadge } from '../components/StatusBadge';
import { LeafletMap } from '../components/LeafletMap';
import {
  FileText,
  CheckCircle2,
  Clock,
  Recycle,
  UserCheck,
  AlertTriangle,
  Send,
  XCircle,
  Truck,
  Filter
} from 'lucide-react';
import { initialUsers } from '../data/mockData';

export const DashboardAdmin = ({
  reports = [],
  onVerifyReport,
  onAssignReport,
  onSelectReport,
  facilities = []
}) => {
  const [filterStatus, setFilterStatus] = useState('Semua');
  const [selectedForAction, setSelectedForAction] = useState(null);
  const [actionType, setActionType] = useState(null); // 'verifikasi' or 'tugaskan'
  
  // Verification Form State
  const [verifStatus, setVerifStatus] = useState('Terverifikasi');
  const [verifCatatan, setVerifCatatan] = useState('');

  // Assignment Form State
  const [petugasId, setPetugasId] = useState('2');
  const [tenggat, setTenggat] = useState('2026-11-24 16:00');
  const [prioritas, setPrioritas] = useState('Tinggi');
  const [assignCatatan, setAssignCatatan] = useState('');

  // KPI Calculations
  const totalLaporan = reports.length;
  const laporanSelesai = reports.filter(r => r.status === 'Selesai').length;
  const dalamPenanganan = reports.filter(r => r.status === 'Dalam Penanganan' || r.status === 'Ditugaskan').length;
  const antreanVerif = reports.filter(r => r.status === 'Menunggu Verifikasi').length;

  // Filtered reports
  const filteredReports = reports.filter(r => {
    if (filterStatus === 'Semua') return true;
    return r.status === filterStatus;
  });

  const handleOpenVerify = (report) => {
    setSelectedForAction(report);
    setActionType('verifikasi');
    setVerifStatus('Terverifikasi');
    setVerifCatatan('');
  };

  const handleOpenAssign = (report) => {
    setSelectedForAction(report);
    setActionType('tugaskan');
    setPrioritas(report.prioritas || 'Tinggi');
    setAssignCatatan('');
  };

  const handleSubmitAction = (e) => {
    e.preventDefault();
    if (actionType === 'verifikasi') {
      onVerifyReport(selectedForAction.id, verifStatus, verifCatatan);
    } else if (actionType === 'tugaskan') {
      onAssignReport(selectedForAction.id, petugasId, tenggat, prioritas, assignCatatan);
    }
    setSelectedForAction(null);
    setActionType(null);
  };

  const petugasList = initialUsers.filter(u => u.role_id === 2);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold text-primary">Operasional Dinas Lingkungan Hidup</span>
          <h2 className="text-2xl font-bold text-on-surface">Dashboard Pengelolaan Sampah Kota</h2>
          <p className="text-xs text-on-surface-muted mt-0.5">Pantau laporan warga, verifikasi tiket, dan koordinasikan armada penanganan</p>
        </div>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Laporan Masuk"
          value={totalLaporan}
          unit="Tiket"
          icon={FileText}
          note="Akumulasi bulan ini"
        />
        <StatCard
          title="Laporan Selesai"
          value={laporanSelesai}
          unit="Tiket"
          icon={CheckCircle2}
          change={`${Math.round((laporanSelesai / Math.max(1, totalLaporan)) * 100)}%`}
          note="Tingkat penyelesaian"
        />
        <StatCard
          title="Dalam Penanganan"
          value={dalamPenanganan}
          unit="Regu"
          icon={Clock}
          changeType="negative"
          note="Penugasan aktif di lapangan"
        />
        <StatCard
          title="Antrean Verifikasi"
          value={antreanVerif}
          unit="Tiket"
          icon={AlertTriangle}
          note="Perlu ditinjau segera"
        />
      </div>

      {/* Main Grid: Report Queue (7 cols) and Operational Mini Map (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Antrean Laporan Baru & Tabel Tiket (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-5 border border-slate-100 shadow-soft">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="font-bold text-base text-on-surface">Daftar Tiket Aduan Masuk</h3>
              <p className="text-xs text-on-surface-muted">Kelola status dan tindakan laporan warga</p>
            </div>

            {/* Filter Status */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
              {['Semua', 'Menunggu Verifikasi', 'Terverifikasi', 'Ditugaskan', 'Dalam Penanganan', 'Selesai'].map(st => (
                <button
                  key={st}
                  onClick={() => setFilterStatus(st)}
                  className={`px-2.5 py-1 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                    filterStatus === st
                      ? 'bg-primary text-white'
                      : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-surface-container-low/70 text-on-surface-muted font-bold uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="py-2.5 px-3 rounded-l-xl">Tiket</th>
                  <th className="py-2.5 px-3">Masalah & Lokasi</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3">Petugas</th>
                  <th className="py-2.5 px-3 text-right rounded-r-xl">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredReports.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="py-8 text-center text-slate-400">
                      Tidak ada laporan dengan status {filterStatus}.
                    </td>
                  </tr>
                ) : (
                  filteredReports.slice(0, 8).map(report => (
                    <tr key={report.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3 px-3 font-bold text-primary whitespace-nowrap">
                        {report.kode}
                      </td>
                      <td className="py-3 px-3">
                        <p className="font-bold text-on-surface line-clamp-1">{report.kategori_nama}</p>
                        <p className="text-[11px] text-on-surface-muted line-clamp-1">{report.alamat}</p>
                      </td>
                      <td className="py-3 px-3 whitespace-nowrap">
                        <StatusBadge status={report.status} size="xs" />
                      </td>
                      <td className="py-3 px-3 text-slate-600 whitespace-nowrap">
                        {report.petugas_nama || '-'}
                      </td>
                      <td className="py-3 px-3 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-1.5">
                          {report.status === 'Menunggu Verifikasi' && (
                            <button
                              onClick={() => handleOpenVerify(report)}
                              className="px-2.5 py-1 bg-primary text-white rounded-lg font-semibold hover:bg-primary-container text-[11px] transition-colors"
                            >
                              Verifikasi
                            </button>
                          )}
                          {report.status === 'Terverifikasi' && (
                            <button
                              onClick={() => handleOpenAssign(report)}
                              className="px-2.5 py-1 bg-purple-700 text-white rounded-lg font-semibold hover:bg-purple-800 text-[11px] transition-colors"
                            >
                              Tugaskan
                            </button>
                          )}
                          <button
                            onClick={() => onSelectReport(report)}
                            className="p-1 text-slate-400 hover:text-primary rounded-lg transition-colors"
                            title="Detail Tiket"
                          >
                            <FileText className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Operational Mini Map & Regu Lapangan (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-soft">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="font-bold text-sm text-on-surface">Peta Titik Pantau Aktif</h3>
                <p className="text-xs text-on-surface-muted">{reports.length} lokasi terpantau di Bandar Lampung</p>
              </div>
            </div>
            <LeafletMap
              reports={reports}
              facilities={facilities}
              onSelectReport={onSelectReport}
              height="h-56"
            />
          </div>

          {/* Regu Lapangan Widget */}
          <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-soft">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-sm text-on-surface flex items-center gap-2">
                <Truck className="w-4 h-4 text-primary" />
                Status Regu Lapangan TRC DLH
              </h3>
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                Siaga Penuh
              </span>
            </div>

            <div className="space-y-2.5">
              {petugasList.map(p => (
                <div key={p.id} className="flex items-center justify-between p-2.5 bg-surface-container-low rounded-xl">
                  <div className="flex items-center gap-2.5">
                    <img src={p.avatar} alt="" className="w-8 h-8 rounded-full object-cover" />
                    <div>
                      <p className="text-xs font-bold text-on-surface">{p.nama}</p>
                      <p className="text-[10px] text-slate-500">{p.unit} • {p.armada}</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-md">
                    {p.status_tugas || 'Aktif'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Modal Verifikasi / Penugasan */}
      {selectedForAction && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-soft-md border border-slate-100 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <h4 className="font-bold text-base text-on-surface">
                {actionType === 'verifikasi' ? 'Verifikasi Laporan Warga' : 'Penugasan Regu Lapangan'}
              </h4>
              <button
                onClick={() => setSelectedForAction(null)}
                className="text-slate-400 hover:text-slate-600"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <div className="text-xs bg-slate-50 p-3 rounded-xl mb-4 border border-slate-100">
              <span className="font-bold text-primary">{selectedForAction.kode}</span>
              <p className="font-bold text-on-surface mt-0.5">{selectedForAction.kategori_nama}</p>
              <p className="text-slate-500">{selectedForAction.alamat}</p>
            </div>

            <form onSubmit={handleSubmitAction} className="space-y-4 text-xs">
              {actionType === 'verifikasi' && (
                <>
                  <div>
                    <label className="block font-semibold mb-1 text-slate-700">Keputusan Verifikasi:</label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setVerifStatus('Terverifikasi')}
                        className={`py-2 px-3 rounded-xl font-bold transition-colors ${
                          verifStatus === 'Terverifikasi'
                            ? 'bg-sky-600 text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        Setujui (Valid)
                      </button>
                      <button
                        type="button"
                        onClick={() => setVerifStatus('Ditolak')}
                        className={`py-2 px-3 rounded-xl font-bold transition-colors ${
                          verifStatus === 'Ditolak'
                            ? 'bg-rose-600 text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        Tolak Laporan
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold mb-1 text-slate-700">
                      Catatan / Alasan {verifStatus === 'Ditolak' && <span className="text-rose-500">*wajib</span>}:
                    </label>
                    <textarea
                      value={verifCatatan}
                      onChange={(e) => setVerifCatatan(e.target.value)}
                      placeholder={verifStatus === 'Ditolak' ? 'Tuliskan alasan penolakan (misal: foto blur)...' : 'Catatan tindak lanjut...'}
                      rows="3"
                      required={verifStatus === 'Ditolak'}
                      className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                </>
              )}

              {actionType === 'tugaskan' && (
                <>
                  <div>
                    <label className="block font-semibold mb-1 text-slate-700">Pilih Petugas / Armada:</label>
                    <select
                      value={petugasId}
                      onChange={(e) => setPetugasId(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
                    >
                      {petugasList.map(p => (
                        <option key={p.id} value={p.id}>
                          {p.nama} ({p.unit} - {p.armada})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold mb-1 text-slate-700">Prioritas Penanganan:</label>
                      <select
                        value={prioritas}
                        onChange={(e) => setPrioritas(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
                      >
                        <option value="Normal">Normal</option>
                        <option value="Tinggi">Tinggi</option>
                        <option value="Darurat">Darurat</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-semibold mb-1 text-slate-700">Tenggat Waktu:</label>
                      <input
                        type="text"
                        value={tenggat}
                        onChange={(e) => setTenggat(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold mb-1 text-slate-700">Instruksi Khusus untuk Petugas:</label>
                    <textarea
                      value={assignCatatan}
                      onChange={(e) => setAssignCatatan(e.target.value)}
                      placeholder="Bawa truk dump besar dan koordinasikan dengan ketua RT..."
                      rows="2"
                      className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                </>
              )}

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setSelectedForAction(null)}
                  className="px-4 py-2 rounded-xl text-slate-600 font-semibold hover:bg-slate-100"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary text-white rounded-xl font-bold hover:bg-primary-container"
                >
                  Simpan Tindakan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

