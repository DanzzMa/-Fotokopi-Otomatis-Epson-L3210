import React, { useState } from 'react';
import { Printer, Info, CheckCircle2, AlertCircle, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';

export const HeaderInfo: React.FC = () => {
  const [showFAQ, setShowFAQ] = useState<boolean>(false);

  return (
    <header className="bg-slate-900 text-white border-b border-slate-800 shadow-lg no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-blue-600 rounded-xl shadow-md shadow-blue-500/20 flex items-center justify-center">
              <Printer className="w-7 h-7 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                  KTP Auto Copier Studio
                </h1>
                <span className="bg-blue-500/20 text-blue-400 text-xs px-2.5 py-0.5 rounded-full font-medium border border-blue-500/30">
                  Epson L3210 Edition
                </span>
              </div>
              <p className="text-slate-400 text-xs sm:text-sm mt-0.5">
                Alat perbanyak KTP massal otomatis dalam 1 kertas A4 tanpa perlu mesin fotokopi besar.
              </p>
            </div>
          </div>

          <button
            onClick={() => setShowFAQ(!showFAQ)}
            className="flex items-center justify-center gap-2 text-xs sm:text-sm bg-slate-800 hover:bg-slate-700 text-blue-300 font-medium px-4 py-2.5 rounded-lg border border-slate-700 transition-all cursor-pointer"
          >
            <Info className="w-4 h-4 text-blue-400" />
            <span>Bisakah Epson L3210 Fotokopi KTP Massal Otomatis?</span>
            {showFAQ ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>

        {/* FAQ Penjelasan Khusus Epson L3210 */}
        {showFAQ && (
          <div className="mt-4 p-4.5 bg-slate-800/80 rounded-xl border border-blue-500/30 text-slate-200 text-sm animate-fadeIn">
            <div className="flex items-start gap-3">
              <Sparkles className="w-6 h-6 text-yellow-400 shrink-0 mt-0.5" />
              <div className="space-y-2">
                <h3 className="font-semibold text-white text-base">
                  Jawaban Langsung & Solusi Cerdas untuk Anda:
                </h3>
                <p className="leading-relaxed text-slate-300">
                  Secara bawaan pabrik (tombol fisik printer), <strong className="text-white">Epson L3210 TIDAK memiliki fitur fotokopi massal otomatis</strong> untuk memperbanyak KTP dalam satu lembar kertas sekaligus. Jika Anda menekan tombol copy di printer berkali-kali, printer hanya akan mencetak ulang di kertas baru.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-700">
                    <div className="flex items-center gap-1.5 text-red-400 font-medium mb-1">
                      <AlertCircle className="w-4 h-4" /> Kendala Printer Bawaan
                    </div>
                    <p className="text-xs text-slate-400">
                      Harus menyusun manual di Microsoft Word/Photoshop satu per satu yang memakan waktu lama dan sering meleset ukurannya.
                    </p>
                  </div>
                  <div className="bg-blue-950/40 p-3 rounded-lg border border-blue-500/40">
                    <div className="flex items-center gap-1.5 text-blue-400 font-medium mb-1">
                      <CheckCircle2 className="w-4 h-4" /> Solusi Aplikasi Web Ini
                    </div>
                    <p className="text-xs text-slate-300">
                      Aplikasi ini memfasilitasi kebutuhan tersebut! Anda cukup foto/upload KTP 1 kali, otomatis digandakan hingga <strong className="text-blue-300">10 KTP dalam 1 kertas A4</strong> presisi siap cetak.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
