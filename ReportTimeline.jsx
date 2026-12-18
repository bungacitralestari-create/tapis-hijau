import React from 'react';
import { StatusBadge } from './StatusBadge';
import { Clock, User, CheckCircle2, AlertCircle, Image as ImageIcon } from 'lucide-react';

export const ReportTimeline = ({ report }) => {
  if (!report) return null;

  return (
    <div className="space-y-6">
      {/* Header Info */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <span className="text-xs font-semibold text-primary">{report.kode}</span>
          <h3 className="text-base font-bold text-on-surface">{report.kategori_nama}</h3>
          <p className="text-xs text-on-surface-muted mt-0.5">{report.alamat} ({report.kecamatan_nama})</p>
        </div>
        <StatusBadge status={report.status} />
      </div>

      {/* Before & After Photo Comparison */}
      {(report.foto_sebelum || report.foto_sesudah || report.foto_url) && (
        <div className="bg-surface-container-low rounded-2xl p-4 border border-slate-100">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-on-surface-muted mb-3 flex items-center gap-1.5">
            <ImageIcon className="w-4 h-4 text-primary" />
            Dokumentasi Bukti Lapangan
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {/* Before Photo */}
            <div>
              <span className="text-[11px] font-semibold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full inline-block mb-1.5">
                Kondisi Awal / Sebelum Ditangani
              </span>
              <div className="h-44 w-full rounded-xl overflow-hidden bg-slate-200 border border-slate-200">
                <img
                  src={report.foto_sebelum || report.foto_url}
                  alt="Kondisi Awal"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>

            {/* After Photo */}
            <div>
              <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full inline-block mb-1.5">
                Kondisi Selesai / Sesudah Pembersihan
              </span>
              <div className="h-44 w-full rounded-xl overflow-hidden bg-slate-200 border border-slate-200 flex items-center justify-center">
                {report.foto_sesudah ? (
                  <img
                    src={report.foto_sesudah}
                    alt="Kondisi Sesudah"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="text-center p-4">
                    <Clock className="w-8 h-8 text-slate-400 mx-auto mb-1 animate-pulse" />
                    <p className="text-xs text-slate-500 font-medium">Menunggu dokumentasi penyelesaian petugas</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Description & Details */}
      <div className="text-sm bg-white p-4 rounded-xl border border-slate-100">
        <p className="font-medium text-xs text-on-surface-muted mb-1">Deskripsi Pelapor:</p>
        <p className="text-on-surface leading-relaxed">{report.deskripsi || 'Tidak ada catatan tambahan.'}</p>
        <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap gap-4 text-xs text-on-surface-muted">
          <span><strong>Estimasi Volume:</strong> {report.volume}</span>
          <span><strong>Prioritas:</strong> {report.prioritas || 'Normal'}</span>
          <span><strong>Pelapor:</strong> {report.pelapor_nama}</span>
        </div>
      </div>

      {/* Vertical Timeline */}
      <div>
        <h4 className="text-xs font-semibold uppercase tracking-wider text-on-surface-muted mb-4">
          Riwayat Progres Penanganan
        </h4>
        <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
          {(report.timeline || []).map((step, idx) => (
            <div key={idx} className="relative">
              {/* Dot */}
              <div className="absolute -left-6 top-1 w-5 h-5 rounded-full bg-white border-2 border-primary flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-primary" />
              </div>

              {/* Content */}
              <div className="bg-white rounded-xl p-3 border border-slate-100 shadow-sm">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-bold text-on-surface">{step.status}</span>
                  <span className="text-[11px] text-on-surface-muted flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {step.time}
                  </span>
                </div>
                <p className="text-xs text-on-surface-variant">{step.catatan}</p>
                {step.user && (
                  <p className="text-[11px] text-primary font-medium mt-1.5 flex items-center gap-1">
                    <User className="w-3 h-3" />
                    {step.user}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

