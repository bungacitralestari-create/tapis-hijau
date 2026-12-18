import React from 'react';
import { Home, MapPin, PlusCircle, Recycle, BookOpen } from 'lucide-react';

export const BottomNav = ({ activeTab, setActiveTab, onOpenLaporModal }) => {
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur border-t border-slate-200 px-2 sm:px-4 py-2 z-40 flex items-center justify-around shadow-soft-md safe-bottom">
      <button
        onClick={() => setActiveTab('warga-home')}
        className={`flex flex-col items-center gap-1 ${activeTab === 'warga-home' ? 'text-primary' : 'text-slate-500'}`}
      >
        <Home className="w-5 h-5" />
        <span className="text-[10px] font-semibold">Beranda</span>
      </button>

      <button
        onClick={() => setActiveTab('peta')}
        className={`flex flex-col items-center gap-1 ${activeTab === 'peta' ? 'text-primary' : 'text-slate-500'}`}
      >
        <MapPin className="w-5 h-5" />
        <span className="text-[10px] font-semibold">Peta</span>
      </button>

      {/* Floating Center Lapor Button */}
      <button
        onClick={onOpenLaporModal}
        className="flex flex-col items-center -mt-5"
      >
        <div className="w-12 h-12 rounded-full bg-primary text-white shadow-soft-md flex items-center justify-center hover:scale-105 active:scale-95 transition-transform">
          <PlusCircle className="w-6 h-6" />
        </div>
        <span className="text-[10px] font-bold text-primary mt-1">Lapor</span>
      </button>

      <button
        onClick={() => setActiveTab('bank-sampah-warga')}
        className={`flex flex-col items-center gap-1 ${activeTab === 'bank-sampah-warga' ? 'text-primary' : 'text-slate-500'}`}
      >
        <Recycle className="w-5 h-5" />
        <span className="text-[10px] font-semibold">Tabungan</span>
      </button>

      <button
        onClick={() => setActiveTab('edukasi')}
        className={`flex flex-col items-center gap-1 ${activeTab === 'edukasi' ? 'text-primary' : 'text-slate-500'}`}
      >
        <BookOpen className="w-5 h-5" />
        <span className="text-[10px] font-semibold">Edukasi</span>
      </button>
    </div>
  );
};

