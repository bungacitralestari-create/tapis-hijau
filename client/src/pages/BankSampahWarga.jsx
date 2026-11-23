import React, { useState } from 'react';
import { initialJenisSampah } from '../data/mockData';
import { TapisMotif } from '../components/TapisMotif';
import {
  Recycle,
  Award,
  Wallet,
  ArrowUpRight,
  Gift,
  Clock,
  Sparkles,
  CheckCircle2
} from 'lucide-react';

export const BankSampahWarga = ({ currentUser }) => {
  const [selectedReward, setSelectedReward] = useState(null);
  const [redeemed, setRedeemed] = useState(false);

  // Mock citizen's transaction history
  const riwayatSetoran = [
    { id: 1, jenis: 'Botol Plastik PET (Bersih)', berat: 12.5, rupiah: 43750, poin: 125, tanggal: '18 Nov 2026' },
    { id: 2, jenis: 'Kardus & Kertas Bekas', berat: 24.0, rupiah: 52800, poin: 240, tanggal: '20 Nov 2026' },
    { id: 3, jenis: 'Minyak Jelantah Dapur', berat: 7.5, rupiah: 48750, poin: 75, tanggal: '22 Nov 2026' }
  ];

  const rewardList = [
    { id: 1, title: 'Saldo GoPay / DANA Rp 25.000', poin: 250, icon: '📱' },
    { id: 2, title: 'Token Listrik PLN Rp 50.000', poin: 500, icon: '⚡' },
    { id: 3, title: 'Bibit Pohon Buah DLH (Alpukat/Mangga)', poin: 150, icon: '🌱' },
    { id: 4, title: 'Tumbler Eksklusif Tapis Hijau DLH', poin: 300, icon: '🍶' }
  ];

  const handleRedeem = (reward) => {
    setSelectedReward(reward);
    setRedeemed(true);
    setTimeout(() => {
      setRedeemed(false);
      setSelectedReward(null);
    }, 3000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <span className="text-xs font-semibold text-primary">Sistem Ekonomi Sirkular Kota</span>
        <h2 className="text-2xl font-bold text-on-surface">Tabungan Bank Sampah Digital</h2>
        <p className="text-xs text-on-surface-muted mt-0.5">Ubah sampah rumah tangga terpilah menjadi saldo tunai dan poin reward</p>
      </div>

      {/* Saldo & Poin Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Saldo Rupiah Card with Tapis Accent */}
        <div className="bg-primary rounded-3xl p-6 text-white relative overflow-hidden shadow-soft-md">
          <div className="absolute right-0 top-0 bottom-0 flex items-center pr-4 pointer-events-none opacity-20">
            <TapisMotif className="w-48 h-48 text-tertiary-light" />
          </div>
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-white/80 flex items-center gap-1.5">
                <Wallet className="w-4 h-4 text-tertiary-light" />
                Saldo Tabungan Sampah
              </span>
              <span className="text-[10px] font-semibold bg-white/20 px-2 py-0.5 rounded-full">
                No. Rek: BS-TKP-0891
              </span>
            </div>
            <p className="text-3xl font-extrabold tracking-tight">Rp 145.000</p>
            <p className="text-xs text-white/80 mt-1">Dapat dicairkan tunai di Bank Sampah Induk DLH</p>
            <div className="mt-5 flex items-center gap-3">
              <button
                onClick={() => alert('Permintaan pencairan dana Rp 145.000 telah diajukan ke Bank Sampah Induk!')}
                className="px-4 py-2 bg-white text-primary rounded-xl font-bold text-xs hover:bg-slate-100 transition-colors shadow-sm"
              >
                Tarik Saldo Tunai
              </button>
            </div>
          </div>
        </div>

        {/* Poin Tapis Card */}
        <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-soft relative overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <Award className="w-4 h-4 text-amber-500" />
              Total Poin Tapis Hijau
            </span>
            <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">
              Level: Warga Lestari
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <p className="text-3xl font-extrabold text-on-surface tracking-tight">{currentUser?.poin || 450}</p>
            <span className="text-xs font-bold text-amber-600">Poin</span>
          </div>
          <p className="text-xs text-on-surface-muted mt-1">Kumpulkan poin dari setoran sampah, kuis, dan aduan valid</p>
          <div className="mt-5">
            <span className="text-[11px] font-semibold text-slate-400">Poin dapat ditukarkan di katalog reward di bawah.</span>
          </div>
        </div>
      </div>

      {/* Grid: Daftar Harga & Riwayat Setoran */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Katalog Harga Sampah Terpilah (6 cols) */}
        <div className="lg:col-span-6 bg-white rounded-2xl p-5 border border-slate-100 shadow-soft">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
            <div>
              <h3 className="font-bold text-base text-on-surface">Katalog Harga & Poin Sampah</h3>
              <p className="text-xs text-on-surface-muted">Standar harga pembelian Bank Sampah DLH Bandar Lampung</p>
            </div>
            <Recycle className="w-5 h-5 text-primary" />
          </div>

          <div className="divide-y divide-slate-100">
            {initialJenisSampah.map(j => (
              <div key={j.id} className="py-3 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-on-surface">{j.nama}</h4>
                  <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md inline-block mt-0.5">
                    Rp {j.harga_per_kg.toLocaleString('id-ID')} / kg
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-amber-600">+{j.poin_per_kg} Poin</span>
                  <span className="text-[10px] text-slate-400 block">per kg</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Riwayat Setoran Terakhir (6 cols) */}
        <div className="lg:col-span-6 bg-white rounded-2xl p-5 border border-slate-100 shadow-soft">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
            <div>
              <h3 className="font-bold text-base text-on-surface">Riwayat Setoran Saya</h3>
              <p className="text-xs text-on-surface-muted">Catatan timbangan sampah yang telah disetor</p>
            </div>
            <Clock className="w-5 h-5 text-slate-400" />
          </div>

          <div className="space-y-3">
            {riwayatSetoran.map(item => (
              <div key={item.id} className="p-3 bg-surface-container-low rounded-xl flex items-center justify-between text-xs">
                <div>
                  <h4 className="font-bold text-on-surface">{item.jenis}</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Berat: <strong>{item.berat} kg</strong> • {item.tanggal}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-emerald-600">+Rp {item.rupiah.toLocaleString('id-ID')}</p>
                  <p className="text-[10px] font-bold text-amber-600">+{item.poin} Poin</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Katalog Penukaran Poin Reward (Mockup) */}
      <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-soft">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
          <div>
            <h3 className="font-bold text-base text-on-surface flex items-center gap-2">
              <Gift className="w-5 h-5 text-tertiary" />
              Tukar Poin Tapis dengan Hadiah Menarik
            </h3>
            <p className="text-xs text-on-surface-muted">Tukarkan poin kontribusi lingkungan Anda dengan berbagai reward menarik</p>
          </div>
        </div>

        {redeemed && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl mb-4 text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            Penukaran "{selectedReward?.title}" berhasil diproses! Kode voucher telah dikirim via SMS.
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {rewardList.map(r => (
            <div key={r.id} className="p-4 rounded-xl border border-slate-100 hover:border-primary/40 bg-white hover:bg-slate-50/50 transition-all flex flex-col justify-between">
              <div>
                <span className="text-2xl mb-2 block">{r.icon}</span>
                <h4 className="text-xs font-bold text-on-surface line-clamp-2">{r.title}</h4>
                <p className="text-xs font-bold text-amber-600 mt-1">{r.poin} Poin Tapis</p>
              </div>
              <button
                onClick={() => handleRedeem(r)}
                className="mt-3 w-full py-2 bg-primary text-white rounded-xl text-xs font-bold hover:bg-primary-container transition-colors"
              >
                Tukarkan
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

