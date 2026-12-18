import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { TopHeader } from './components/TopHeader';
import { BottomNav } from './components/BottomNav';
import { ReportTimeline } from './components/ReportTimeline';
import { DashboardAdmin } from './pages/DashboardAdmin';
import { DashboardKadis } from './pages/DashboardKadis';
import { PetaPublik } from './pages/PetaPublik';
import { PortalWarga } from './pages/PortalWarga';
import { BankSampahWarga } from './pages/BankSampahWarga';
import { BankSampahAdmin } from './pages/BankSampahAdmin';
import { TugasPetugas } from './pages/TugasPetugas';
import { EdukasiKuis } from './pages/EdukasiKuis';
import { LoginRegister } from './pages/LoginRegister';

import {
  initialUsers,
  initialReports,
  initialFasilitas
} from './data/mockData';
import { api } from './services/api';
import { XCircle, CheckCircle2 } from 'lucide-react';

export default function App() {
  // Start with Admin Siti Rahma for immediate operational overview, or switch freely
  const [currentUser, setCurrentUser] = useState(initialUsers[0]);
  // Pengunjung masuk melalui halaman akses terlebih dahulu agar tujuan dan pengguna sistem jelas.
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Navigation tab
  const [activeTab, setActiveTab] = useState('admin-dashboard');

  // Core Data
  const [reports, setReports] = useState(initialReports);
  const [facilities, setFacilities] = useState(initialFasilitas);
  const [selectedReportDetail, setSelectedReportDetail] = useState(null);

  // Global Toast
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  // Synchronize active tab when switching user role
  const handleSwitchUser = (user) => {
    setCurrentUser(user);
    if (user.role_name === 'Warga') {
      setActiveTab('warga-home');
    } else if (user.role_name === 'Petugas') {
      setActiveTab('petugas-tasks');
    } else if (user.role_name === 'Kadis') {
      setActiveTab('kadis-dashboard');
    } else {
      setActiveTab('admin-dashboard');
    }
    showToast(`Beralih ke akun: ${user.nama} (${user.role_name})`);
  };

  // Notification list
  const notifications = [
    { id: 1, judul: 'Laporan Baru Menunggu', isi: 'Laporan TH-2611-0001 di Tj. Karang Pusat siap diverifikasi.', dibaca: false, created_at: '08:15' },
    { id: 2, judul: 'Penugasan Selesai', isi: 'Regu Alpha TRC telah menuntaskan pembersihan di Way Halim.', dibaca: true, created_at: 'Kemarin' }
  ];

  // Actions
  const handleCreateReport = async (reportData) => {
    const created = await api.createReport(reportData);
    setReports(prev => [created, ...prev]);
    showToast(`Laporan [${created.kode}] berhasil dikirim ke DLH!`);
  };

  const handleVerifyReport = async (id, status, catatan) => {
    const updated = await api.verifyReport(id, status, catatan, currentUser?.nama);
    setReports(prev => prev.map(r => r.id === id ? { ...r, status, timeline: updated?.timeline || r.timeline } : r));
    showToast(`Laporan berhasil diubah menjadi: ${status}`);
  };

  const handleAssignReport = async (id, petugasId, tenggat, prioritas, catatan) => {
    const updated = await api.assignReport(id, petugasId, tenggat, prioritas, catatan, currentUser?.nama);
    setReports(prev => prev.map(r => r.id === id ? {
      ...r,
      status: 'Ditugaskan',
      petugas_id: parseInt(petugasId),
      petugas_nama: updated?.petugas_nama || 'Petugas TRC DLH',
      prioritas: prioritas || r.prioritas,
      timeline: updated?.timeline || r.timeline
    } : r));
    showToast('Petugas berhasil ditugaskan ke lokasi aduan!');
  };

  const handleTaskAction = async (id, aksi, data) => {
    const updated = await api.handleReportTask(id, aksi, data);
    setReports(prev => prev.map(r => {
      if (r.id === id) {
        return {
          ...r,
          status: aksi === 'mulai' ? 'Dalam Penanganan' : aksi === 'selesai' ? 'Selesai' : 'Kendala',
          foto_sebelum: data.foto_sebelum || r.foto_sebelum,
          foto_sesudah: data.foto_sesudah || r.foto_sesudah,
          timeline: updated?.timeline || r.timeline
        };
      }
      return r;
    }));
    showToast(`Progres tugas berhasil diperbarui ke: ${aksi}`);
  };

  const handleDepositWaste = async (userId, jenisId, beratKg) => {
    const res = await api.depositWaste(userId, jenisId, beratKg);
    showToast(`Setoran ${beratKg} kg sampah sukses dicatat!`);
  };

  const handleRewardPoints = (points) => {
    setCurrentUser(prev => ({ ...prev, poin: (prev.poin || 0) + points }));
    showToast(`Bonus +${points} Poin Tapis berhasil ditambahkan ke akun Anda!`);
  };

  if (!isLoggedIn) {
    return (
      <LoginRegister
        onLoginSuccess={(user) => {
          setIsLoggedIn(true);
          handleSwitchUser(user);
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-surface">
      {/* Toast Alert */}
      {toast && (
        <div className="fixed top-20 right-6 z-50 bg-on-surface text-white px-4 py-3 rounded-2xl shadow-soft-md text-xs font-bold flex items-center gap-2 animate-in fade-in slide-in-from-top-3 duration-200">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{toast.message}</span>
        </div>
      )}

      {/* Desktop Fixed Sidebar */}
      <div className="hidden lg:block">
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          currentUser={currentUser}
          onLogout={() => setIsLoggedIn(false)}
        />
      </div>

      {/* Top Header */}
      <TopHeader
        currentUser={currentUser}
        onSwitchUser={handleSwitchUser}
        notifications={notifications}
      />

      {/* Main Content Area */}
      <main className="lg:pl-72 pt-16 min-h-screen p-4 lg:p-8 pb-24 lg:pb-8">
        <div className="max-w-7xl mx-auto">
          {activeTab === 'admin-dashboard' && (
            <DashboardAdmin
              reports={reports}
              facilities={facilities}
              onVerifyReport={handleVerifyReport}
              onAssignReport={handleAssignReport}
              onSelectReport={(r) => setSelectedReportDetail(r)}
            />
          )}

          {activeTab === 'admin-verifikasi' && (
            <DashboardAdmin
              reports={reports}
              facilities={facilities}
              onVerifyReport={handleVerifyReport}
              onAssignReport={handleAssignReport}
              onSelectReport={(r) => setSelectedReportDetail(r)}
            />
          )}

          {activeTab === 'kadis-dashboard' && (
            <DashboardKadis reports={reports} />
          )}

          {activeTab === 'peta' && (
            <PetaPublik
              reports={reports}
              facilities={facilities}
              onSelectReport={(r) => setSelectedReportDetail(r)}
            />
          )}

          {activeTab === 'warga-home' && (
            <PortalWarga
              currentUser={currentUser}
              reports={reports}
              onCreateReport={handleCreateReport}
              onSelectReport={(r) => setSelectedReportDetail(r)}
              setActiveTab={setActiveTab}
            />
          )}

          {activeTab === 'bank-sampah-warga' && (
            <BankSampahWarga currentUser={currentUser} />
          )}

          {activeTab === 'bank-sampah-admin' && (
            <BankSampahAdmin onDepositWaste={handleDepositWaste} />
          )}

          {activeTab === 'petugas-tasks' && (
            <TugasPetugas
              currentUser={currentUser}
              reports={reports}
              onHandleTask={handleTaskAction}
              onSelectReport={(r) => setSelectedReportDetail(r)}
            />
          )}

          {activeTab === 'edukasi' && (
            <EdukasiKuis
              currentUser={currentUser}
              onRewardPoints={handleRewardPoints}
            />
          )}
        </div>
      </main>

      {/* Citizen Mobile Bottom Navigation */}
      {currentUser?.role_name === 'Warga' && (
        <BottomNav
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onOpenLaporModal={() => setActiveTab('warga-home')}
        />
      )}

      {/* DETAIL REPORT & TIMELINE MODAL */}
      {selectedReportDetail && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 shadow-soft-md border border-slate-100 my-8">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <h3 className="font-bold text-base text-on-surface">Detail Progres Aduan Lingkungan</h3>
              <button
                onClick={() => setSelectedReportDetail(null)}
                className="text-slate-400 hover:text-slate-600"
              >
                <XCircle className="w-6 h-6" />
              </button>
            </div>

            <ReportTimeline report={selectedReportDetail} />

            <div className="mt-6 pt-4 border-t border-slate-100 text-right">
              <button
                onClick={() => setSelectedReportDetail(null)}
                className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-colors"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

