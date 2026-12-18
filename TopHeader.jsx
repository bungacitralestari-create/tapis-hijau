import React, { useState } from 'react';
import { Search, Bell, Shield, ChevronDown, CheckCircle, Award } from 'lucide-react';
import { initialUsers } from '../data/mockData';

export const TopHeader = ({
  currentUser,
  onSwitchUser,
  notifications = [],
  onOpenReportModal,
  onNotificationClick
}) => {
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [showNotifMenu, setShowNotifMenu] = useState(false);

  const unreadCount = notifications.filter(n => !n.dibaca).length;

  return (
    <header className="h-[72px] bg-white/85 backdrop-blur-xl border-b border-white/80 shadow-[0_4px_24px_rgba(19,27,46,0.04)] fixed top-0 right-0 left-0 lg:left-72 z-20 px-3 sm:px-5 lg:px-8 flex items-center justify-between">
      {/* Search Input */}
      <div className="flex items-center gap-3 w-40 sm:w-64 lg:w-[28rem]">
        <div className="relative w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari laporan, lokasi, atau kecamatan..."
            className="w-full bg-slate-50/90 border border-slate-200/70 pl-9 pr-4 py-2.5 rounded-2xl text-xs text-on-surface placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all"
          />
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        {/* Quick Demo Role Switcher */}
        <div className="relative">
          <button
            onClick={() => {
              setShowRoleMenu(!showRoleMenu);
              setShowNotifMenu(false);
            }}
            className="flex items-center gap-2 bg-white hover:bg-primary/5 border border-slate-200/80 px-3 py-2 rounded-2xl text-xs font-semibold text-on-surface shadow-sm transition-all"
          >
            <Shield className="w-3.5 h-3.5 text-primary" />
            <span className="hidden sm:inline">Role:</span>
            <span className="text-primary font-bold">{currentUser?.role_name}</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {showRoleMenu && (
            <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-soft-md border border-slate-100 p-2 z-50">
              <div className="px-3 py-2 text-[11px] font-bold text-on-surface-muted uppercase tracking-wider border-b border-slate-100">
                Pilih Akun Demo (4 Role)
              </div>
              <div className="space-y-1 mt-1">
                {initialUsers.map(user => (
                  <button
                    key={user.id}
                    onClick={() => {
                      onSwitchUser(user);
                      setShowRoleMenu(false);
                    }}
                    className={`w-full flex items-center justify-between p-2 rounded-xl text-xs transition-colors ${
                      currentUser?.id === user.id ? 'bg-primary-container/10 font-bold text-primary' : 'hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <div className="text-left">
                      <p className="font-semibold">{user.nama}</p>
                      <p className="text-[10px] text-slate-400">{user.role_name}</p>
                    </div>
                    {currentUser?.id === user.id && <CheckCircle className="w-4 h-4 text-primary" />}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Warga Points Badge */}
        {currentUser?.role_name === 'Warga' && (
          <div className="hidden sm:flex items-center gap-1.5 bg-amber-50 border border-amber-200/80 px-3 py-1.5 rounded-xl text-xs font-bold text-amber-800">
            <Award className="w-3.5 h-3.5 text-amber-600" />
            <span>{currentUser.poin || 0} Poin</span>
          </div>
        )}

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotifMenu(!showNotifMenu);
              setShowRoleMenu(false);
            }}
            className="w-10 h-10 rounded-2xl bg-white hover:bg-primary/5 border border-slate-200/80 flex items-center justify-center text-on-surface-variant relative shadow-sm transition-all"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="w-2 h-2 rounded-full bg-rose-500 absolute top-2 right-2 ring-2 ring-white" />
            )}
          </button>

          {showNotifMenu && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-soft-md border border-slate-100 p-3 z-50">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <span className="text-xs font-bold text-on-surface">Notifikasi Sistem</span>
                <span className="text-[11px] font-semibold text-primary">{unreadCount} baru</span>
              </div>
              <div className="max-h-72 overflow-y-auto space-y-2 mt-2">
                {notifications.length === 0 ? (
                  <p className="text-xs text-slate-400 py-4 text-center">Belum ada notifikasi.</p>
                ) : (
                  notifications.map((n, idx) => (
                    <div
                      key={idx}
                      onClick={() => onNotificationClick && onNotificationClick(n)}
                      className="p-2.5 rounded-xl bg-surface-container-low/60 hover:bg-surface-container-low text-xs cursor-pointer transition-colors"
                    >
                      <p className="font-bold text-on-surface text-[12px]">{n.judul}</p>
                      <p className="text-[11px] text-on-surface-variant mt-0.5">{n.isi}</p>
                      <span className="text-[10px] text-slate-400 mt-1 block">{n.created_at}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

