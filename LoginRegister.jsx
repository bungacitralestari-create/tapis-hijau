import React, { useState } from 'react';
import { TapisMotif } from '../components/TapisMotif';
import { initialUsers } from '../data/mockData';
import { Shield, User, Lock, Mail, Phone, MapPin, ArrowRight, Users, ClipboardCheck, Truck, BarChart3, Smartphone, CheckCircle2 } from 'lucide-react';

export const LoginRegister = ({ onLoginSuccess }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nama, setNama] = useState('');
  const [noHp, setNoHp] = useState('');

  const handleDemoLogin = (user) => {
    onLoginSuccess(user);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isRegister) {
      const newUser = {
        id: Date.now(),
        nama,
        email,
        no_hp: noHp,
        role_id: 1,
        role_name: 'Warga',
        poin: 50
      };
      onLoginSuccess(newUser);
    } else {
      const found = initialUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
      if (found) {
        onLoginSuccess(found);
      } else {
        // Fallback default warga
        onLoginSuccess(initialUsers[0]);
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f8f6] text-on-surface px-4 py-6 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-[1.05fr_.95fr] gap-6 lg:gap-8 items-stretch">
          {/* Penjelasan sistem */}
          <section className="relative overflow-hidden rounded-[28px] bg-primary text-white p-6 sm:p-8 lg:p-10 shadow-soft-md">
            <div className="absolute -right-20 -top-20 w-64 h-64 rounded-full border-[32px] border-white/10" />
            <div className="absolute -left-20 -bottom-24 w-72 h-72 rounded-full border-[36px] border-tertiary-light/10" />
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-7">
                <div className="w-12 h-12 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center">
                  <span className="font-extrabold text-lg">TH</span>
                </div>
                <div>
                  <p className="font-extrabold tracking-tight text-lg">Tapis Hijau</p>
                  <p className="text-xs text-white/70">Platform lingkungan perkotaan</p>
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider bg-white/10 border border-white/15 px-3 py-1.5 rounded-full">
                <MapPin className="w-3.5 h-3.5" /> Kota Bandar Lampung, Lampung, Indonesia
              </span>

              <h1 className="mt-5 text-3xl sm:text-4xl lg:text-[42px] leading-tight font-extrabold tracking-tight">
                Lapor Sampah, Pantau Penanganannya.
              </h1>
              <p className="mt-4 text-sm sm:text-base text-white/80 leading-relaxed max-w-xl">
                Tapis Hijau adalah prototipe sistem pelaporan dan pemantauan pengelolaan sampah yang menghubungkan warga Kota Bandar Lampung dengan Dinas Lingkungan Hidup (DLH) untuk mempercepat tindak lanjut laporan di wilayah kota.
              </p>

              <div className="mt-7 grid sm:grid-cols-2 gap-3">
                {[
                  ['Warga', 'Mengirim laporan dan memantau status', Users],
                  ['Admin DLH', 'Memverifikasi dan menugaskan laporan', ClipboardCheck],
                  ['Petugas', 'Menangani laporan di lapangan', Truck],
                  ['Kepala Dinas', 'Memantau kondisi dan kinerja layanan', BarChart3]
                ].map(([title, desc, Icon]) => (
                  <div key={title} className="rounded-2xl bg-white/10 border border-white/10 p-3.5 flex gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0"><Icon className="w-4 h-4" /></div>
                    <div>
                      <p className="text-xs font-bold">{title}</p>
                      <p className="text-[11px] text-white/65 mt-0.5 leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-2 text-[11px] font-semibold text-white/80">
                <span className="px-3 py-1.5 rounded-full bg-white/10">20 Kecamatan</span>
                <span className="px-3 py-1.5 rounded-full bg-white/10">Pelaporan berbasis lokasi</span>
                <span className="px-3 py-1.5 rounded-full bg-white/10">Mobile-first untuk warga</span>
              </div>
            </div>
          </section>

          {/* Akses sistem */}
          <section className="bg-white rounded-[28px] p-6 sm:p-8 border border-slate-200/80 shadow-soft-md flex flex-col justify-center">
            <div className="text-center mb-6">
              <div className="w-14 h-14 rounded-2xl bg-primary text-white flex items-center justify-center mx-auto mb-3 shadow-soft">
                <Shield className="w-7 h-7" />
              </div>
              <h2 className="text-2xl font-extrabold text-on-surface">Masuk ke Tapis Hijau</h2>
              <p className="text-xs text-on-surface-muted mt-1 max-w-sm mx-auto">Pilih akses sesuai peran Anda dalam pengelolaan lingkungan Kota Bandar Lampung.</p>
              <div className="tapis-gradient-line w-24 mx-auto mt-3 rounded-full" />
            </div>

            <div className="bg-surface-container-low p-4 rounded-2xl mb-5 border border-slate-100">
              <div className="flex items-start gap-2.5">
                <Smartphone className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-bold text-on-surface">Dirancang untuk penggunaan warga melalui HP</p>
                  <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">Tampilan otomatis menyesuaikan layar ponsel agar warga dapat melapor, melihat peta, dan memantau status tanpa tampilan yang berantakan.</p>
                </div>
              </div>
            </div>

            <div className="mb-5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-primary mb-2">Akses cepat untuk demo lomba</p>
              <div className="grid grid-cols-2 gap-2">
                {initialUsers.slice(0, 4).map(u => (
                  <button key={u.id} type="button" onClick={() => handleDemoLogin(u)} className="p-3 rounded-xl border border-slate-200 bg-white hover:border-primary/40 hover:bg-primary/5 text-left transition-all">
                    <p className="font-bold text-xs truncate">{u.nama.split(' ')[0]}</p>
                    <span className="text-[10px] text-primary font-semibold">{u.role_name}</span>
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
              {isRegister && (
                <>
                  <div><label className="block font-bold text-slate-700 mb-1">Nama Lengkap</label><div className="relative"><User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" /><input type="text" required value={nama} onChange={(e) => setNama(e.target.value)} placeholder="Nama sesuai identitas" className="w-full bg-slate-50 border border-slate-200 pl-9 pr-3 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20" /></div></div>
                  <div><label className="block font-bold text-slate-700 mb-1">Nomor WhatsApp / HP</label><div className="relative"><Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" /><input type="text" required value={noHp} onChange={(e) => setNoHp(e.target.value)} placeholder="08xxxxxxxxxx" className="w-full bg-slate-50 border border-slate-200 pl-9 pr-3 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20" /></div></div>
                </>
              )}
              <div><label className="block font-bold text-slate-700 mb-1">Alamat Email</label><div className="relative"><Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" /><input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email@anda.com" className="w-full bg-slate-50 border border-slate-200 pl-9 pr-3 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20" /></div></div>
              <div><label className="block font-bold text-slate-700 mb-1">Kata Sandi</label><div className="relative"><Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" /><input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="w-full bg-slate-50 border border-slate-200 pl-9 pr-3 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20" /></div></div>
              <button type="submit" className="w-full py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary-container transition-all shadow-sm mt-2 flex items-center justify-center gap-1.5"><span>{isRegister ? 'Daftar Akun Warga' : 'Masuk ke Sistem'}</span><ArrowRight className="w-4 h-4" /></button>
            </form>

            <div className="mt-5 text-center text-xs">
              <button type="button" onClick={() => setIsRegister(!isRegister)} className="text-primary font-bold hover:underline">{isRegister ? 'Sudah memiliki akun? Masuk di sini' : 'Belum punya akun warga? Daftar sekarang'}</button>
            </div>
            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-center gap-2 text-[10px] text-slate-400"><CheckCircle2 className="w-3.5 h-3.5 text-primary" /> Fokus layanan: pelaporan sampah dan tindak lanjut lingkungan di Kota Bandar Lampung.</div>
          </section>
        </div>
      </div>
    </div>
  );
};

