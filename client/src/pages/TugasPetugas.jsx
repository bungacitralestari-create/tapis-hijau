import React, { useState } from 'react';
import { StatusBadge } from '../components/StatusBadge';
import {
  Truck,
  CheckCircle2,
  Clock,
  MapPin,
  Camera,
  AlertTriangle,
  Upload,
  XCircle,
  FileText
} from 'lucide-react';

export const TugasPetugas = ({
  currentUser,
  reports = [],
  onHandleTask,
  onSelectReport
}) => {
  const [selectedTask, setSelectedTask] = useState(null);
  const [actionType, setActionType] = useState(null); // 'mulai', 'selesai', 'kendala'

  // Photo uploads
  const [fotoSebelum, setFotoSebelum] = useState('');
  const [fotoSesudah, setFotoSesudah] = useState('');
  const [catatan, setCatatan] = useState('');

  // Tasks assigned to this officer or unassigned active
  const myTasks = reports.filter(r =>
    r.status === 'Ditugaskan' ||
    r.status === 'Dalam Penanganan' ||
    r.status === 'Kendala'
  );

  const completedToday = reports.filter(r => r.status === 'Selesai');

  const handleOpenAction = (task, type) => {
    setSelectedTask(task);
    setActionType(type);
    setFotoSebelum(task.foto_sebelum || task.foto_url || '');
    setFotoSesudah('');
    setCatatan('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedTask) return;

    onHandleTask(selectedTask.id, actionType, {
      foto_sebelum: fotoSebelum,
      foto_sesudah: fotoSesudah,
      catatan,
      petugas_nama: currentUser?.nama || 'Budi Santoso'
    });

    setSelectedTask(null);
    setActionType(null);
  };

  return (
    <div className="space-y-6">
      {/* Officer Header */}
      <div className="bg-primary rounded-3xl p-6 text-white shadow-soft">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-tertiary-light bg-black/20 px-2.5 py-0.5 rounded-full inline-block mb-1.5">
              Portal Regu Lapangan TRC DLH
            </span>
            <h2 className="text-2xl font-bold tracking-tight">
              {currentUser?.nama || 'Petugas Lapangan'}
            </h2>
            <p className="text-xs text-white/80 mt-1">
              Unit: {currentUser?.unit || 'Regu Alpha TRC'} • Armada: {currentUser?.armada || 'Dump Truck BE-9021-AZ'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-white/10 backdrop-blur px-4 py-2 rounded-2xl border border-white/20 text-center">
              <span className="text-xs text-white/70 block">Tugas Aktif</span>
              <span className="text-xl font-extrabold text-white">{myTasks.length}</span>
            </div>
            <div className="bg-white/10 backdrop-blur px-4 py-2 rounded-2xl border border-white/20 text-center">
              <span className="text-xs text-white/70 block">Selesai Hari Ini</span>
              <span className="text-xl font-extrabold text-tertiary-light">{completedToday.length}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Task List */}
      <div>
        <h3 className="font-bold text-base text-on-surface mb-3 flex items-center gap-2">
          <Truck className="w-5 h-5 text-primary" />
          Antrean Penanganan Hari Ini
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {myTasks.length === 0 ? (
            <div className="col-span-2 text-center py-12 bg-white rounded-2xl border border-slate-100 p-6">
              <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-2" />
              <h4 className="font-bold text-sm text-on-surface">Seluruh Tugas Tuntas!</h4>
              <p className="text-xs text-slate-500 mt-1">Tidak ada antrean penanganan aktif saat ini. Tetap siaga di posko.</p>
            </div>
          ) : (
            myTasks.map(task => (
              <div
                key={task.id}
                className="bg-white rounded-2xl p-5 border border-slate-100 shadow-soft hover:shadow-soft-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-bold text-primary">{task.kode}</span>
                    <StatusBadge status={task.status} size="xs" />
                  </div>

                  <h4 className="font-bold text-sm text-on-surface line-clamp-1">{task.kategori_nama}</h4>
                  <p className="text-xs text-slate-500 line-clamp-2 mt-1 flex items-start gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                    {task.alamat} ({task.kecamatan_nama})
                  </p>

                  <div className="mt-3 flex items-center gap-2 text-[11px] text-slate-600 bg-surface-container-low p-2 rounded-xl">
                    <span>Prioritas: <strong>{task.prioritas || 'Normal'}</strong></span>
                    <span>•</span>
                    <span>Volume: <strong>{task.volume}</strong></span>
                  </div>

                  {task.foto_url && (
                    <div className="mt-3 h-32 rounded-xl overflow-hidden bg-slate-100 border border-slate-100">
                      <img src={task.foto_url} alt="" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2">
                  {task.status === 'Ditugaskan' && (
                    <button
                      onClick={() => handleOpenAction(task, 'mulai')}
                      className="flex-1 py-2 bg-amber-600 text-white font-bold text-xs rounded-xl hover:bg-amber-700 transition-colors"
                    >
                      Mulai Tangani
                    </button>
                  )}

                  {task.status === 'Dalam Penanganan' && (
                    <button
                      onClick={() => handleOpenAction(task, 'selesai')}
                      className="flex-1 py-2 bg-emerald-600 text-white font-bold text-xs rounded-xl hover:bg-emerald-700 transition-colors"
                    >
                      Unggah Bukti Selesai
                    </button>
                  )}

                  <button
                    onClick={() => handleOpenAction(task, 'kendala')}
                    className="px-3 py-2 bg-rose-50 text-rose-700 hover:bg-rose-100 rounded-xl font-bold text-xs transition-colors"
                    title="Laporkan Kendala"
                  >
                    Kendala
                  </button>

                  <button
                    onClick={() => onSelectReport(task)}
                    className="p-2 text-slate-400 hover:text-primary rounded-xl transition-colors"
                    title="Detail Lengkap"
                  >
                    <FileText className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* MODAL AKSI PETUGAS */}
      {selectedTask && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-soft-md border border-slate-100 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <h4 className="font-bold text-base text-on-surface">
                {actionType === 'mulai' && 'Mulai Penanganan Lokasi'}
                {actionType === 'selesai' && 'Selesaikan Tugas & Unggah Bukti Bersih'}
                {actionType === 'kendala' && 'Laporkan Kendala Lapangan'}
              </h4>
              <button onClick={() => setSelectedTask(null)} className="text-slate-400 hover:text-slate-600">
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              {actionType === 'mulai' && (
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Foto Kondisi Awal Sebelum Ditangani:
                  </label>
                  <input
                    type="text"
                    value={fotoSebelum}
                    onChange={(e) => setFotoSebelum(e.target.value)}
                    placeholder="URL foto awal..."
                    className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl text-xs focus:outline-none"
                  />
                  <span className="text-[10px] text-slate-400 mt-1 block">
                    Foto dari laporan warga otomatis digunakan jika tidak diisi ulang.
                  </span>
                </div>
              )}

              {actionType === 'selesai' && (
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Foto Bukti Selesai (Sesudah Pembersihan) *wajib:
                  </label>
                  <input
                    type="text"
                    required
                    value={fotoSesudah}
                    onChange={(e) => setFotoSesudah(e.target.value)}
                    placeholder="Masukkan URL foto hasil bersih..."
                    className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl text-xs focus:outline-none"
                  />
                  {/* Preset quick photo */}
                  <button
                    type="button"
                    onClick={() => setFotoSesudah('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80')}
                    className="mt-1 text-[11px] font-semibold text-primary underline"
                  >
                    Gunakan Foto Contoh Area Bersih
                  </button>
                </div>
              )}

              <div>
                <label className="block font-bold text-slate-700 mb-1">Catatan Lapangan:</label>
                <textarea
                  value={catatan}
                  onChange={(e) => setCatatan(e.target.value)}
                  placeholder={actionType === 'kendala' ? 'Jelaskan hambatan di lokasi...' : 'Catatan hasil kerja...'}
                  rows="3"
                  required={actionType === 'kendala'}
                  className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setSelectedTask(null)}
                  className="px-4 py-2 rounded-xl text-slate-600 font-semibold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className={`px-4 py-2 text-white rounded-xl font-bold ${
                    actionType === 'selesai' ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-primary hover:bg-primary-container'
                  }`}
                >
                  Simpan Progres
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

