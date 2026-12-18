import React, { useState } from 'react';
import { TapisMotif } from '../components/TapisMotif';
import { initialUsers } from '../data/mockData';
import { Shield, User, Lock, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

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
    <div className="min-h-screen bg-surface flex flex-col justify-center items-center p-4 sm:p-6 relative overflow-hidden">
      <div className="absolute -top-32 -left-20 w-72 h-72 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute -bottom-32 -right-20 w-72 h-72 rounded-full bg-tertiary-light/20 blur-3xl" />
      <div className="max-w-md w-full bg-white/95 backdrop-blur rounded-[2rem] p-6 sm:p-8 border border-white shadow-[0_24px_80px_rgba(19,27,46,0.12)] relative overflow-hidden">
        {/* Subtle Tapis motif in background */}
        <div className="absolute -right-6 -bottom-6 pointer-events-none opacity-10">
          <TapisMotif className="w-48 h-48 text-primary" />
        </div>

        {/* Brand Header */}
        <div className="text-center mb-6">
          <div className="w-16 h-16 rounded-[1.25rem] bg-gradient-to-br from-primary to-primary-container text-white flex items-center justify-center mx-auto mb-3 shadow-soft-md ring-4 ring-primary/5">
            <span className="font-extrabold text-xl tracking-wider">TH</span>
          </div>
          <h2 className="text-2xl font-bold text-on-surface">Tapis Hijau</h2>
          <p className="text-xs text-on-surface-muted mt-0.5">
            Dinas Lingkungan Hidup Kota Bandar Lampung
          </p>
          <div className="tapis-gradient-line w-24 mx-auto mt-3 rounded-full" />
        </div>

        {/* Demo Fast Login Bar */}
        <div className="bg-surface-container-low p-3.5 rounded-2xl mb-6 border border-slate-100">
          <span className="text-[10px] font-bold uppercase tracking-wider text-primary block mb-2 text-center">
            Akses Cepat Demo (Pilih Salah Satu Role):
          </span>
          <div className="grid grid-cols-2 gap-2">
            {initialUsers.slice(0, 4).map(u => (
              <button
                key={u.id}
                type="button"
                onClick={() => handleDemoLogin(u)}
                className="py-1.5 px-2 bg-white hover:bg-primary hover:text-white border border-slate-200/80 rounded-xl text-left text-xs transition-all shadow-sm"
              >
                <p className="font-bold truncate text-[11px]">{u.nama.split(' ')[0]}</p>
                <span className="text-[10px] opacity-75 block">{u.role_name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Form Standard */}
        <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
          {isRegister && (
            <>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Nama Lengkap:</label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={nama}
                    onChange={(e) => setNama(e.target.value)}
                    placeholder="Nama sesuai KTP..."
                    className="w-full bg-slate-50 border border-slate-200 pl-9 pr-3 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Nomor WhatsApp / HP:</label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={noHp}
                    onChange={(e) => setNoHp(e.target.value)}
                    placeholder="0812xxxxxxxx"
                    className="w-full bg-slate-50 border border-slate-200 pl-9 pr-3 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
              </div>
            </>
          )}

          <div>
            <label className="block font-bold text-slate-700 mb-1">Alamat Email:</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@anda.com"
                className="w-full bg-slate-50 border border-slate-200 pl-9 pr-3 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Kata Sandi:</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-50 border border-slate-200 pl-9 pr-3 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-gradient-to-r from-primary to-primary-container text-white font-bold rounded-2xl hover:-translate-y-0.5 transition-all shadow-soft-md mt-2 flex items-center justify-center gap-1.5"
          >
            <span>{isRegister ? 'Daftar Akun Warga Baru' : 'Masuk ke Tapis Hijau'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-5 text-center text-xs">
          <button
            type="button"
            onClick={() => setIsRegister(!isRegister)}
            className="text-primary font-bold hover:underline"
          >
            {isRegister ? 'Sudah memiliki akun? Masuk di sini' : 'Belum punya akun warga? Daftar sekarang'}
          </button>
        </div>
      </div>
    </div>
  );
};

