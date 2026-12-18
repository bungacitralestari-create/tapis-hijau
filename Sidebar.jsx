import React from 'react';
import {
  LayoutDashboard,
  MapPin,
  ClipboardCheck,
  Recycle,
  BookOpen,
  BarChart3,
  LogOut,
  ShieldCheck,
  Truck
} from 'lucide-react';
import { TapisMotif } from './TapisMotif';

export const Sidebar = ({ activeTab, setActiveTab, currentUser, onLogout }) => {
  const role = currentUser?.role_name || 'Admin';

  // Navigation config per role
  const getNavItems = () => {
    if (role === 'Warga') {
      return [
        { id: 'warga-home', label: 'Portal Warga', icon: LayoutDashboard },
        { id: 'peta', label: 'Peta Sebaran Laporan', icon: MapPin },
        { id: 'bank-sampah-warga', label: 'Tabungan Sampah', icon: Recycle },
        { id: 'edukasi', label: 'Edukasi & Kuis Lingkungan', icon: BookOpen }
      ];
    }

    if (role === 'Petugas') {
      return [
        { id: 'petugas-tasks', label: 'Tugas Hari Ini', icon: Truck },
        { id: 'peta', label: 'Peta Lokasi Tugas', icon: MapPin },
        { id: 'edukasi', label: 'Panduan Operasional', icon: BookOpen }
      ];
    }

    if (role === 'Kadis') {
      return [
        { id: 'kadis-dashboard', label: 'Dashboard Eksekutif', icon: BarChart3 },
        { id: 'peta', label: 'Peta Sebaran Kota', icon: MapPin },
        { id: 'admin-verifikasi', label: 'Monitoring Operasional', icon: ClipboardCheck },
        { id: 'bank-sampah-admin', label: 'Data Bank Sampah', icon: Recycle }
      ];
    }

    // Default: Admin DLH
    return [
      { id: 'admin-dashboard', label: 'Dashboard Operasional', icon: LayoutDashboard },
      { id: 'admin-verifikasi', label: 'Verifikasi & Penugasan', icon: ClipboardCheck },
      { id: 'peta', label: 'Peta Titik Pantau', icon: MapPin },
      { id: 'bank-sampah-admin', label: 'Kelola Bank Sampah', icon: Recycle },
      { id: 'kadis-dashboard', label: 'Laporan Eksekutif', icon: BarChart3 },
      { id: 'edukasi', label: 'Kelola Edukasi', icon: BookOpen }
    ];
  };

  const navItems = getNavItems();

  return (
    <aside className="w-72 bg-white/95 backdrop-blur-xl border-r border-slate-100/90 flex flex-col h-screen fixed left-0 top-0 z-30 shadow-[8px_0_30px_rgba(19,27,46,0.05)]">
      {/* Brand Header */}
      <div className="p-5 pb-4 bg-gradient-to-br from-white to-primary/5">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-primary to-primary-container flex items-center justify-center text-white shadow-soft-md relative overflow-hidden ring-4 ring-primary/5">
            <TapisMotif className="w-8 h-8 text-tertiary-light opacity-50" />
            <span className="font-bold text-sm tracking-wider z-10">TH</span>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h1 className="font-bold text-base text-on-surface tracking-tight">Tapis Hijau</h1>
              <span className="bg-primary-container text-white text-[10px] font-bold px-1.5 py-0.5 rounded">DLH</span>
            </div>
            <p className="text-[11px] text-on-surface-muted font-medium">Kota Bandar Lampung</p>
          </div>
        </div>
      </div>

      {/* Lampung Tapis Accent Divider */}
      <div className="tapis-gradient-line mx-5 mb-4 rounded-full" />

      {/* Navigation List */}
      <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
        <div className="px-3 py-1.5 text-[11px] font-semibold text-on-surface-muted uppercase tracking-wider">
          Navigasi Utama
        </div>
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-150 ${
                isActive
                  ? 'bg-gradient-to-r from-primary to-primary-container text-white shadow-soft-md'
                  : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-on-surface-muted'}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* System Status & Operator Widget */}
      <div className="p-4 border-t border-slate-100 bg-gradient-to-t from-slate-50 to-white">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[11px] font-semibold text-on-surface-muted">Sistem Operasional Aktif</span>
        </div>

        <div className="flex items-center justify-between bg-white p-2.5 rounded-xl border border-slate-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary-container/10 text-primary font-bold text-xs flex items-center justify-center">
              {currentUser?.nama?.charAt(0) || 'U'}
            </div>
            <div className="text-left overflow-hidden">
              <p className="text-xs font-bold text-on-surface truncate w-32">{currentUser?.nama || 'User'}</p>
              <span className="text-[10px] font-medium text-primary bg-primary/10 px-1.5 py-0.2 rounded-md">
                {role}
              </span>
            </div>
          </div>
          <button
            onClick={onLogout}
            title="Keluar Akun"
            className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg transition-colors"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
};

