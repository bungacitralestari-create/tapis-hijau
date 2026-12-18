import React, { useState } from 'react';
import { StatusBadge } from '../components/StatusBadge';
import { TapisMotif, TapisBannerAccent } from '../components/TapisMotif';
import { LeafletMap } from '../components/LeafletMap';
import {
  PlusCircle,
  Clock,
  MapPin,
  Recycle,
  Award,
  ChevronRight,
  Upload,
  CheckCircle2,
  XCircle,
  FileText,
  AlertCircle
} from 'lucide-react';
import { initialKategori, initialKecamatan } from '../data/mockData';

export const PortalWarga = ({
  currentUser,
  reports = [],
  onCreateReport,
  onSelectReport,
  setActiveTab
}) => {
  const [showModalLapor, setShowModalLapor] = useState(false);

  // Form State
  const [fotoUrl, setFotoUrl] = useState('');
  const [kategoriId, setKategoriId] = useState('1');
  const [kecamatanId, setKecamatanId] = useState('1');
  const [volume, setVolume] = useState('Sedang (3-5 Gerobak)');
  const [alamat, setAlamat] = useState('');
  const [deskripsi, setDeskripsi] = useState('');
  const [selectedPin, setSelectedPin] = useState({ lat: -5.4131, lng: 105.2575 });

  const myReports = reports.filter(r => r.user_id === (currentUser?.id || 1));

  const handlePickPresetPhoto = (url) => {
    setFotoUrl(url);
  };

  const handleSubmitLapor = (e) => {
    e.preventDefault();
    const kat = initialKategori.find(k => k.id === parseInt(kategoriId));
    const kec = initialKecamatan.find(k => k.id === parseInt(kecamatanId));

    onCreateReport({
      user_id: currentUser?.id || 1,
      pelapor_nama: currentUser?.nama || 'Ahmad Fauzi',
      kategori_id: parseInt(kategoriId),
      kategori_nama: kat ? kat.nama : 'Sampah Liar',
      kecamatan_id: parseInt(kecamatanId),
      kecamatan_nama: kec ? kec.nama : 'Tanjung Karang Pusat',
      volume,
      deskripsi,
      foto_url: fotoUrl || 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=800&q=80',
      latitude: selectedPin.lat,
      longitude: selectedPin.lng,
      alamat: alamat || `Jl. Raden Intan, Kec. ${kec ? kec.nama : 'Tanjung Karang Pusat'}`,
      prioritas: 'Normal'
    });

    setShowModalLapor(false);
    // Reset form
    setDeskripsi('');
    setAlamat('');
    setFotoUrl('');
  };

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Identitas layanan */}
      <div className="bg-white rounded-2xl border border-slate-200/80 px-4 py-3.5 sm:px-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 shadow-soft">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-primary">Portal Warga · Kota Bandar Lampung</p>
          <h2 className="text-sm sm:text-base font-extrabold text-on-surface mt-0.5">Layanan pelaporan sampah dan lingkungan</h2>
          <p className="text-[11px] text-slate-500 mt-0.5">Digunakan warga untuk melaporkan masalah lingkungan dan memantau tindak lanjut oleh DLH Kota Bandar Lampung.</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="px-2.5 py-1.5 rounded-lg bg-primary/10 text-primary text-[10px] font-bold">Indonesia</span>
          <span className="px-2.5 py-1.5 rounded-lg bg-amber-50 text-amber-800 text-[10px] font-bold">20 Kecamatan</span>
        </div>
      </div>

      {/* Welcome Citizen Banner with Tapis Accents */}
      <div className="bg-primary rounded-3xl p-6 text-white relative overflow-hidden shadow-soft-md">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 flex items-center justify-end pr-6 pointer-events-none opacity-20">
          <TapisMotif className="w-56 h-56 text-tertiary-light" />
        </div>

        <div className="relative z-10 max-w-xl">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-tertiary-light bg-black/20 px-2.5 py-0.5 rounded-full">
              Portal Warga Peduli Lingkungan
            </span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight">
            Tabik Pun, {currentUser?.nama?.split(' ')[0] || 'Warga'}!
          </h2>
          <p className="text-xs text-white/80 mt-1 leading-relaxed">
            Laporkan tumpukan sampah liar di sekitar Anda, pantau proses pembersihan oleh petugas DLH, dan kumpulkan poin reward melalui Bank Sampah.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              onClick={() => setShowModalLapor(true)}
              className="flex items-center gap-2 bg-white text-primary px-4 py-2.5 rounded-xl font-bold text-xs hover:bg-slate-100 transition-all shadow-sm"
            >
              <PlusCircle className="w-4 h-4 text-primary" />
              Buat Laporan Baru
            </button>
            <button
              onClick={() => setActiveTab('bank-sampah-warga')}
              className="flex items-center gap-2 bg-primary-container text-white border border-white/20 px-4 py-2.5 rounded-xl font-bold text-xs hover:bg-primary-container/80 transition-all"
            >
              <Recycle className="w-4 h-4 text-tertiary-light" />
              Tabungan: Rp 145.000 ({currentUser?.poin || 450} Poin)
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-soft"><p className="text-[10px] uppercase tracking-wider font-bold text-primary">1 · Warga</p><p className="text-xs font-bold mt-1">Laporkan</p><p className="text-[11px] text-slate-500 mt-1 leading-relaxed">Kirim foto, kategori, lokasi, dan deskripsi masalah dari HP.</p></div>
        <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-soft"><p className="text-[10px] uppercase tracking-wider font-bold text-primary">2 · DLH Kota</p><p className="text-xs font-bold mt-1">Verifikasi & tugaskan</p><p className="text-[11px] text-slate-500 mt-1 leading-relaxed">Admin memeriksa laporan lalu meneruskan tugas kepada petugas lapangan.</p></div>
        <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-soft"><p className="text-[10px] uppercase tracking-wider font-bold text-primary">3 · Petugas</p><p className="text-xs font-bold mt-1">Tangani & perbarui</p><p className="text-[11px] text-slate-500 mt-1 leading-relaxed">Petugas menangani lokasi dan memperbarui status sampai selesai.</p></div>
      </div>

      {/* Grid: Laporan Saya (7 cols) & Info Tabungan/Edukasi (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Laporan Saya */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-5 border border-slate-100 shadow-soft">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
            <div>
              <h3 className="font-bold text-base text-on-surface">Laporan Saya ({myReports.length})</h3>
              <p className="text-xs text-on-surface-muted">Pantau status penanganan aduan yang Anda kirimkan</p>
            </div>
            <button
              onClick={() => setShowModalLapor(true)}
              className="text-xs font-bold text-primary flex items-center gap-1 hover:underline"
            >
              <PlusCircle className="w-4 h-4" />
              Lapor Baru
            </button>
          </div>

          <div className="space-y-3">
            {myReports.length === 0 ? (
              <div className="text-center py-10">
                <FileText className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                <p className="text-xs text-slate-500 font-semibold">Anda belum memiliki riwayat laporan.</p>
                <button
                  onClick={() => setShowModalLapor(true)}
                  className="mt-3 px-4 py-2 bg-primary text-white rounded-xl text-xs font-bold"
                >
                  Kirim Laporan Pertama
                </button>
              </div>
            ) : (
              myReports.map(report => (
                <div
                  key={report.id}
                  onClick={() => onSelectReport(report)}
                  className="p-3.5 rounded-xl border border-slate-100 hover:border-primary/40 bg-white hover:bg-slate-50/60 transition-all cursor-pointer flex items-center justify-between gap-3 shadow-sm"
                >
                  <div className="flex items-center gap-3 overflow-hidden">
                    <img
                      src={report.foto_url}
                      alt=""
                      className="w-14 h-14 rounded-xl object-cover bg-slate-100 shrink-0"
                    />
                    <div className="overflow-hidden">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-[11px] font-bold text-primary">{report.kode}</span>
                        <StatusBadge status={report.status} size="xs" />
                      </div>
                      <h4 className="text-xs font-bold text-on-surface truncate">{report.kategori_nama}</h4>
                      <p className="text-[11px] text-slate-500 truncate flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                        {report.alamat}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Info Tabungan Sampah & Banner Edukasi (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          {/* Card Tabungan Sampah Ringkas */}
          <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-soft">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-on-surface-muted">Dompet Bank Sampah</span>
              <Recycle className="w-5 h-5 text-primary" />
            </div>

            <div className="bg-surface-container-low p-4 rounded-xl border border-slate-100">
              <p className="text-[11px] text-slate-500 font-medium">Total Saldo Terkumpul</p>
              <p className="text-2xl font-bold text-on-surface tracking-tight mt-0.5">Rp 145.000</p>
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-200/60 text-xs">
                <span className="text-slate-500">Poin Tapis: <strong>{currentUser?.poin || 450}</strong></span>
                <button
                  onClick={() => setActiveTab('bank-sampah-warga')}
                  className="font-bold text-primary hover:underline"
                >
                  Buka Tabungan &rarr;
                </button>
              </div>
            </div>
          </div>

          {/* Banner Edukasi */}
          <div className="bg-gradient-to-br from-primary-container to-primary rounded-2xl p-5 text-white shadow-soft relative overflow-hidden">
            <TapisBannerAccent />
            <span className="text-[10px] font-bold bg-tertiary-light text-tertiary px-2 py-0.5 rounded-full inline-block mt-2 mb-1.5">
              Program DLH Kota
            </span>
            <h4 className="text-sm font-bold leading-snug">
              Pilah Sampah dari Rumah Berhadiah Saldo E-Wallet & Token Listrik
            </h4>
            <p className="text-xs text-white/80 mt-1 leading-relaxed">
              Kumpulkan botol plastik, kardus, dan minyak jelantah. Setorkan ke titik Bank Sampah terdekat dan cairkan saldonya.
            </p>
            <button
              onClick={() => setActiveTab('edukasi')}
              className="mt-3 px-3 py-1.5 bg-white text-primary text-xs font-bold rounded-xl hover:bg-slate-100 transition-colors"
            >
              Baca Panduan & Ikuti Kuis
            </button>
          </div>
        </div>
      </div>

      {/* MODAL BUAT LAPORAN BARU */}
      {showModalLapor && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-soft-md border border-slate-100 my-8">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                  <PlusCircle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-on-surface">Buat Laporan Lingkungan</h3>
                  <p className="text-[11px] text-slate-500">DLH Kota Bandar Lampung akan segera menindaklanjuti</p>
                </div>
              </div>
              <button
                onClick={() => setShowModalLapor(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <XCircle className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSubmitLapor} className="space-y-4 text-xs">
              {/* Foto Masalah */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">Foto Bukti Masalah:</label>
                <div className="flex items-center gap-2 mb-2">
                  <input
                    type="text"
                    value={fotoUrl}
                    onChange={(e) => setFotoUrl(e.target.value)}
                    placeholder="Tempel URL Foto atau pilih foto contoh di bawah..."
                    className="flex-1 bg-slate-50 border border-slate-200 p-2.5 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                {/* Preset Photo Selectors */}
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-slate-400">Contoh Foto Cepat:</span>
                  <button
                    type="button"
                    onClick={() => handlePickPresetPhoto('https://images.unsplash.com/photo-1605600659873-d808a13e4d2a?auto=format&fit=crop&w=800&q=80')}
                    className="text-[11px] font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-md hover:bg-primary/20"
                  >
                    Tumpukan Sampah
                  </button>
                  <button
                    type="button"
                    onClick={() => handlePickPresetPhoto('https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=800&q=80')}
                    className="text-[11px] font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-md hover:bg-primary/20"
                  >
                    TPS Meluber
                  </button>
                  <button
                    type="button"
                    onClick={() => handlePickPresetPhoto('https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&w=800&q=80')}
                    className="text-[11px] font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-md hover:bg-primary/20"
                  >
                    Saluran Tersumbat
                  </button>
                </div>
                {fotoUrl && (
                  <div className="mt-2 h-28 w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                    <img src={fotoUrl} alt="Preview" className="w-full h-full object-cover" />
                  </div>
                )}
              </div>

              {/* Kategori & Kecamatan */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Kategori Masalah:</label>
                  <select
                    value={kategoriId}
                    onChange={(e) => setKategoriId(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-primary/20"
                  >
                    {initialKategori.map(k => (
                      <option key={k.id} value={k.id}>{k.nama}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Kecamatan:</label>
                  <select
                    value={kecamatanId}
                    onChange={(e) => {
                      setKecamatanId(e.target.value);
                      const kec = initialKecamatan.find(k => k.id === parseInt(e.target.value));
                      if (kec) setSelectedPin({ lat: kec.lat, lng: kec.lng });
                    }}
                    className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-primary/20"
                  >
                    {initialKecamatan.map(k => (
                      <option key={k.id} value={k.id}>{k.nama}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Estimasi Volume */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">Estimasi Volume Sampah:</label>
                <div className="grid grid-cols-3 gap-2">
                  {['Kecil (< 1 Gerobak)', 'Sedang (3-5 Gerobak)', 'Besar (1 Truk)'].map(v => (
                    <button
                      type="button"
                      key={v}
                      onClick={() => setVolume(v)}
                      className={`p-2 rounded-xl text-center font-bold text-[11px] transition-colors ${
                        volume === v
                          ? 'bg-primary text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>

              {/* Pin Lokasi pada Peta Interaktif */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Pilih Titik Lokasi pada Peta (Klik untuk Menancapkan Pin):
                </label>
                <LeafletMap
                  pickerMode={true}
                  selectedLocation={selectedPin}
                  onLocationSelect={(lat, lng) => setSelectedPin({ lat, lng })}
                  height="h-44"
                />
                <span className="text-[10px] text-slate-400 mt-1 block">
                  Koordinat: {selectedPin.lat.toFixed(5)}, {selectedPin.lng.toFixed(5)}
                </span>
              </div>

              {/* Alamat & Deskripsi */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">Alamat / Patokan Lokasi:</label>
                <input
                  type="text"
                  required
                  value={alamat}
                  onChange={(e) => setAlamat(e.target.value)}
                  placeholder="Contoh: Jl. Raden Intan No. 45, depan ruko fotokopi..."
                  className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Deskripsi Tambahan:</label>
                <textarea
                  value={deskripsi}
                  onChange={(e) => setDeskripsi(e.target.value)}
                  placeholder="Jelaskan kondisi (misal: bau menyengat, lalat, menutup trotoar)..."
                  rows="2"
                  className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowModalLapor(false)}
                  className="px-4 py-2.5 rounded-xl text-slate-600 font-semibold hover:bg-slate-100"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-primary text-white rounded-xl font-bold hover:bg-primary-container shadow-sm transition-all"
                >
                  Kirim Laporan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

