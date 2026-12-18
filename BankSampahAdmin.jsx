import React, { useState } from 'react';
import { initialUsers, initialJenisSampah } from '../data/mockData';
import { Recycle, UserCheck, Scale, CheckCircle2, AlertCircle } from 'lucide-react';

export const BankSampahAdmin = ({ onDepositWaste }) => {
  const [userId, setUserId] = useState('1');
  const [jenisId, setJenisId] = useState('1');
  const [beratKg, setBeratKg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const selectedJenis = initialJenisSampah.find(j => j.id === parseInt(jenisId)) || initialJenisSampah[0];
  const berat = parseFloat(beratKg) || 0;
  const estimasiRupiah = berat * selectedJenis.harga_per_kg;
  const estimasiPoin = Math.round(berat * selectedJenis.poin_per_kg);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (berat <= 0) return;

    if (onDepositWaste) {
      onDepositWaste(parseInt(userId), parseInt(jenisId), berat);
    }

    setSuccessMsg(`Setoran ${berat} kg ${selectedJenis.nama} berhasil dicatat! (+Rp ${estimasiRupiah.toLocaleString('id-ID')}, +${estimasiPoin} Poin)`);
    setBeratKg('');
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  const wargaList = initialUsers.filter(u => u.role_id === 1);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <span className="text-xs font-semibold text-primary">Operasional Bank Sampah Induk DLH</span>
        <h2 className="text-2xl font-bold text-on-surface">Input Penimbangan & Setoran Nasabah</h2>
        <p className="text-xs text-on-surface-muted mt-0.5">Timbang sampah terpilah warga, sistem otomatis mengkalkulasi saldo rupiah & poin</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Form Input Setoran (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-slate-100 shadow-soft">
          <h3 className="font-bold text-base text-on-surface pb-3 border-b border-slate-100 mb-4 flex items-center gap-2">
            <Scale className="w-5 h-5 text-primary" />
            Formulir Timbangan Sampah Masuk
          </h3>

          {successMsg && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl mb-4 text-xs font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              {successMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            {/* Pilih Nasabah */}
            <div>
              <label className="block font-bold text-slate-700 mb-1">Pilih Nasabah Warga:</label>
              <select
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-primary/20"
              >
                {wargaList.map(w => (
                  <option key={w.id} value={w.id}>
                    {w.nama} ({w.email}) - {w.no_hp}
                  </option>
                ))}
              </select>
            </div>

            {/* Pilih Jenis Sampah */}
            <div>
              <label className="block font-bold text-slate-700 mb-1">Kategori Jenis Sampah:</label>
              <select
                value={jenisId}
                onChange={(e) => setJenisId(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-primary/20"
              >
                {initialJenisSampah.map(j => (
                  <option key={j.id} value={j.id}>
                    {j.nama} — Rp {j.harga_per_kg.toLocaleString('id-ID')}/kg (+{j.poin_per_kg} Poin)
                  </option>
                ))}
              </select>
            </div>

            {/* Berat Sampah */}
            <div>
              <label className="block font-bold text-slate-700 mb-1">Berat Timbangan (Kilogram):</label>
              <div className="relative">
                <input
                  type="number"
                  step="0.1"
                  required
                  min="0.1"
                  value={beratKg}
                  onChange={(e) => setBeratKg(e.target.value)}
                  placeholder="Contoh: 15.5"
                  className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl text-base font-bold text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 font-bold text-slate-400">
                  KG
                </span>
              </div>
            </div>

            {/* Kalkulasi Otomatis */}
            <div className="p-4 bg-surface-container-low rounded-xl border border-slate-200/60 space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
                Hasil Perhitungan Otomatis Sistem
              </span>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-600">Nilai Tunai Nasabah:</span>
                <span className="font-extrabold text-emerald-700 text-sm">
                  Rp {estimasiRupiah.toLocaleString('id-ID')}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-600">Reward Poin Tambahan:</span>
                <span className="font-extrabold text-amber-700 text-sm">
                  +{estimasiPoin} Poin Tapis
                </span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-primary text-white rounded-xl font-bold text-xs hover:bg-primary-container transition-all shadow-sm"
            >
              Simpan & Cetak Bukti Setoran
            </button>
          </form>
        </div>

        {/* Info & Standar Mutu Bank Sampah (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-soft">
            <h4 className="font-bold text-sm text-on-surface mb-2">Panduan Penerimaan Sampah DLH</h4>
            <ul className="space-y-2 text-xs text-on-surface-variant list-disc pl-4">
              <li>Pastikan botol plastik PET bersih dari sisa cairan manis atau minyak.</li>
              <li>Kardus harus dalam kondisi kering dan telah dilipat padat.</li>
              <li>Minyak jelantah ditampung dalam jerigen atau botol tertutup rapat tanpa air.</li>
              <li>Bahan yang tercampur sampah basah dapur wajib ditolak.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

