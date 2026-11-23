import React, { useState } from 'react';
import { initialEdukasi, initialKuis } from '../data/mockData';
import { BookOpen, Award, CheckCircle2, XCircle, ArrowRight } from 'lucide-react';

export const EdukasiKuis = ({ currentUser, onRewardPoints }) => {
  const [activeTab, setActiveTab] = useState('artikel');
  const [jawabanUser, setJawabanUser] = useState({});
  const [hasilKuis, setHasilKuis] = useState({});
  const [totalPoinDidapat, setTotalPoinDidapat] = useState(0);

  const handlePilihJawaban = (kuisId, opsiIndex) => {
    setJawabanUser({
      ...jawabanUser,
      [kuisId]: opsiIndex
    });
  };

  const handleCekJawaban = (kuisItem) => {
    const isBenar = jawabanUser[kuisItem.id] === kuisItem.jawaban_benar;
    setHasilKuis({
      ...hasilKuis,
      [kuisItem.id]: {
        isBenar,
        sudahDicek: true
      }
    });

    if (isBenar) {
      const bonus = kuisItem.poin_hadiah || 50;
      setTotalPoinDidapat(prev => prev + bonus);
      if (onRewardPoints) onRewardPoints(bonus);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <span className="text-xs font-semibold text-primary">Literasi Pengelolaan Sampah Kota</span>
        <h2 className="text-2xl font-bold text-on-surface">Edukasi & Kuis Lingkungan Hidup</h2>
        <p className="text-xs text-on-surface-muted mt-0.5">Tingkatkan wawasan pilah sampah dan menangkan Poin Tapis melalui kuis interaktif</p>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200">
        <button
          onClick={() => setActiveTab('artikel')}
          className={`pb-3 text-xs font-bold transition-colors relative ${
            activeTab === 'artikel'
              ? 'text-primary border-b-2 border-primary'
              : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          Artikel Panduan Lingkungan
        </button>
        <button
          onClick={() => setActiveTab('kuis')}
          className={`pb-3 text-xs font-bold transition-colors relative ${
            activeTab === 'kuis'
              ? 'text-primary border-b-2 border-primary'
              : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          Kuis Berhadiah Poin (+50 Poin / Soal)
        </button>
      </div>

      {/* Tab Artikel */}
      {activeTab === 'artikel' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {initialEdukasi.map(art => (
            <div key={art.id} className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-soft hover:shadow-soft-md transition-all flex flex-col justify-between">
              <div>
                <div className="h-44 w-full bg-slate-100 overflow-hidden">
                  <img src={art.gambar_url} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="p-5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-primary bg-primary/10 px-2 py-0.5 rounded-full inline-block mb-2">
                    {art.kategori}
                  </span>
                  <h3 className="font-bold text-sm text-on-surface mb-2 leading-snug">{art.judul}</h3>
                  <p className="text-xs text-on-surface-variant line-clamp-4 leading-relaxed">{art.isi}</p>
                </div>
              </div>
              <div className="p-5 pt-0">
                <button
                  onClick={() => alert(`Membaca lengkap: ${art.judul}`)}
                  className="text-xs font-bold text-primary flex items-center gap-1 hover:underline"
                >
                  Baca Selengkapnya <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab Kuis */}
      {activeTab === 'kuis' && (
        <div className="space-y-4 max-w-2xl">
          {totalPoinDidapat > 0 && (
            <div className="bg-amber-50 border border-amber-200 text-amber-800 p-4 rounded-2xl flex items-center justify-between text-xs font-bold">
              <span className="flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-600" />
                Selamat! Anda berhasil mengumpulkan +{totalPoinDidapat} Poin Tapis dari Kuis!
              </span>
            </div>
          )}

          {initialKuis.map((k, idx) => {
            const hasil = hasilKuis[k.id];
            return (
              <div key={k.id} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-soft">
                <span className="text-[11px] font-bold text-primary mb-1 block">Pertanyaan #{idx + 1}</span>
                <h4 className="font-bold text-sm text-on-surface mb-4 leading-snug">{k.pertanyaan}</h4>

                <div className="space-y-2 mb-4">
                  {k.opsi.map((opsi, oIdx) => {
                    const isSelected = jawabanUser[k.id] === oIdx;
                    return (
                      <button
                        key={oIdx}
                        disabled={hasil?.sudahDicek}
                        onClick={() => handlePilihJawaban(k.id, oIdx)}
                        className={`w-full text-left p-3 rounded-xl text-xs font-medium border transition-colors ${
                          isSelected
                            ? 'bg-primary/10 border-primary text-primary font-bold'
                            : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {opsi}
                      </button>
                    );
                  })}
                </div>

                {!hasil?.sudahDicek ? (
                  <button
                    disabled={jawabanUser[k.id] === undefined}
                    onClick={() => handleCekJawaban(k)}
                    className="px-4 py-2 bg-primary text-white rounded-xl text-xs font-bold hover:bg-primary-container disabled:opacity-50 transition-all"
                  >
                    Kirim Jawaban
                  </button>
                ) : (
                  <div className={`p-3 rounded-xl text-xs ${hasil.isBenar ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-rose-50 text-rose-800 border border-rose-200'}`}>
                    <p className="font-bold flex items-center gap-1.5 mb-1">
                      {hasil.isBenar ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          Jawaban Benar! (+50 Poin Tapis)
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4 text-rose-600" />
                          Jawaban Kurang Tepat
                        </>
                      )}
                    </p>
                    <p className="text-[11px] leading-relaxed">{k.penjelasan}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

