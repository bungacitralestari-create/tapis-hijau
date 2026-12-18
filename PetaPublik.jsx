import React, { useState } from 'react';
import { LeafletMap } from '../components/LeafletMap';
import { StatusBadge } from '../components/StatusBadge';
import { MapPin, Filter, Layers, Eye } from 'lucide-react';
import { initialKategori } from '../data/mockData';

export const PetaPublik = ({ reports = [], facilities = [], onSelectReport }) => {
  const [filterStatus, setFilterStatus] = useState('Semua');
  const [filterKategori, setFilterKategori] = useState('Semua');
  const [showFasilitas, setShowFasilitas] = useState({ TPS: true, bank_sampah: true, RTH: true });

  const filteredReports = reports.filter(r => {
    if (filterStatus !== 'Semua' && r.status !== filterStatus) return false;
    if (filterKategori !== 'Semua' && r.kategori_id !== parseInt(filterKategori)) return false;
    return true;
  });

  const activeFacilities = facilities.filter(f => showFasilitas[f.tipe]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold text-primary">Sistem Informasi Geografis Kebersihan</span>
          <h2 className="text-2xl font-bold text-on-surface">Peta Sebaran Laporan & Fasilitas Kota</h2>
          <p className="text-xs text-on-surface-muted mt-0.5">Pantau titik pantau sampah, TPS 3R, Bank Sampah Induk, dan RTH di Bandar Lampung</p>
        </div>

        {/* Layer Toggles */}
        <div className="flex items-center gap-2 bg-white p-1.5 rounded-2xl border border-slate-200/80 shadow-soft text-xs font-semibold">
          <span className="text-slate-400 pl-2 flex items-center gap-1 text-[11px]">
            <Layers className="w-3.5 h-3.5" /> Layer:
          </span>
          <label className="flex items-center gap-1.5 cursor-pointer px-2 py-1 rounded-xl hover:bg-slate-50">
            <input
              type="checkbox"
              checked={showFasilitas.TPS}
              onChange={(e) => setShowFasilitas({ ...showFasilitas, TPS: e.target.checked })}
              className="accent-primary"
            />
            <span>TPS 3R</span>
          </label>
          <label className="flex items-center gap-1.5 cursor-pointer px-2 py-1 rounded-xl hover:bg-slate-50">
            <input
              type="checkbox"
              checked={showFasilitas.bank_sampah}
              onChange={(e) => setShowFasilitas({ ...showFasilitas, bank_sampah: e.target.checked })}
              className="accent-amber-500"
            />
            <span>Bank Sampah</span>
          </label>
          <label className="flex items-center gap-1.5 cursor-pointer px-2 py-1 rounded-xl hover:bg-slate-50">
            <input
              type="checkbox"
              checked={showFasilitas.RTH}
              onChange={(e) => setShowFasilitas({ ...showFasilitas, RTH: e.target.checked })}
              className="accent-emerald-500"
            />
            <span>Ruang Hijau</span>
          </label>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-soft flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-bold text-slate-500 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" /> Filter Status:
          </span>
          {['Semua', 'Menunggu Verifikasi', 'Terverifikasi', 'Ditugaskan', 'Dalam Penanganan', 'Selesai'].map(st => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-3 py-1.5 rounded-xl font-semibold transition-colors ${
                filterStatus === st
                  ? 'bg-primary text-white'
                  : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        <div>
          <select
            value={filterKategori}
            onChange={(e) => setFilterKategori(e.target.value)}
            className="bg-surface-container-low border border-slate-200 px-3 py-1.5 rounded-xl font-semibold text-slate-700 focus:outline-none"
          >
            <option value="Semua">Semua Kategori Masalah</option>
            {initialKategori.map(k => (
              <option key={k.id} value={k.id}>{k.nama}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Map with Sidebar List */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8">
          <LeafletMap
            reports={filteredReports}
            facilities={activeFacilities}
            onSelectReport={onSelectReport}
            height="h-[540px]"
          />
        </div>

        {/* Visible Reports List */}
        <div className="lg:col-span-4 bg-white rounded-2xl p-5 border border-slate-100 shadow-soft flex flex-col h-[540px]">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
            <h3 className="font-bold text-sm text-on-surface">Titik Terpantau ({filteredReports.length})</h3>
            <span className="text-[11px] text-slate-400">Klik untuk melihat detail</span>
          </div>

          <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
            {filteredReports.map(r => (
              <div
                key={r.id}
                onClick={() => onSelectReport(r)}
                className="p-3 rounded-xl border border-slate-100 hover:border-primary/40 bg-surface-container-low/40 hover:bg-white transition-all cursor-pointer"
              >
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span className="text-[11px] font-bold text-primary">{r.kode}</span>
                  <StatusBadge status={r.status} size="xs" />
                </div>
                <h4 className="font-bold text-xs text-on-surface line-clamp-1">{r.kategori_nama}</h4>
                <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">{r.alamat}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

