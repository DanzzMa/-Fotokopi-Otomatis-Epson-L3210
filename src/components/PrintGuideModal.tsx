import React from 'react';
import { X, Printer, ArrowRightLeft, CheckCircle, AlertTriangle } from 'lucide-react';

interface PrintGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrintGuideModal: React.FC<PrintGuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 animate-fadeIn no-print">
      <div className="bg-slate-900 text-white rounded-2xl border border-slate-800 max-w-2xl w-full overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-slate-900/90 sticky top-0">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-amber-500/20 rounded-lg text-amber-400">
              <ArrowRightLeft className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base sm:text-lg">Panduan Fotokopi Bolak-Balik Presisi</h3>
              <p className="text-xs text-slate-400">Khusus Printer Epson L3210 & Printer Tanpa Auto-Duplex</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6 text-sm leading-relaxed no-scrollbar">
          <div className="bg-blue-950/50 border border-blue-500/40 p-4 rounded-xl text-blue-200 text-xs">
            <p>
              Karena Epson L3210 adalah printer entry-level yang memasukkan kertas dari baki atas (Top-Loading rear tray), teknik membalik kertasnya sangat sederhana dan akurat jika mengikuti panduan ini.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* TAHAP 1 */}
            <div className="bg-slate-800/80 border border-slate-700 p-5 rounded-2xl relative">
              <span className="absolute -top-3 left-4 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                TAHAP 1: Cetak Depan
              </span>
              <div className="mt-3 space-y-3 text-slate-300 text-xs">
                <p>1. Atur aplikasi ini ke mode <strong className="text-white">"Depan Saja"</strong>.</p>
                <p>2. Masukkan 1 lembar kertas A4 kosong ke baki atas Epson L3210.</p>
                <p>3. Klik <strong className="text-blue-400">Cetak Sekarang (Ctrl+P)</strong> dan biarkan printer menyelesaikan cetakan sisi depan KTP.</p>
                <div className="p-3 bg-slate-900 rounded-lg border border-slate-700 mt-2 flex items-center gap-2">
                  <Printer className="w-8 h-8 text-blue-400 shrink-0" />
                  <span className="text-[11px] text-slate-400">Kertas keluar di bawah dengan gambar KTP menghadap ke atas.</span>
                </div>
              </div>
            </div>

            {/* TAHAP 2 */}
            <div className="bg-slate-800/80 border border-slate-700 p-5 rounded-2xl relative">
              <span className="absolute -top-3 left-4 bg-amber-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                TAHAP 2: Balik & Cetak Belakang
              </span>
              <div className="mt-3 space-y-3 text-slate-300 text-xs">
                <p>1. Ambil kertas yang baru saja keluar.</p>
                <p>
                  2. <strong className="text-amber-300 font-semibold underline">PENTING:</strong> Jangan diputar atas-bawah! Cukup <strong className="text-white">balikkan kertas ke belakang (seperti membalik halaman buku)</strong> lalu masukkan kembali ke baki atas. Bagian yang sudah tercetak menghadap ke belakang.
                </p>
                <p>3. Di aplikasi ini, ganti ke gambar KTP Belakang, lalu klik <strong className="text-amber-400">Cetak Sekarang</strong> lagi.</p>
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-2 border-t border-slate-800">
            <h4 className="font-bold text-white flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-400" /> Tips Anti Meleset Ukuran:
            </h4>
            <ul className="list-disc list-inside space-y-1.5 text-xs text-slate-300 pl-1">
              <li>Pada kotak dialog Print (Chrome/Edge), hapus centang <strong>"Headers and footers"</strong>.</li>
              <li>Atur Margins ke <strong>"None"</strong> atau <strong>"Default"</strong>.</li>
              <li>Scale harus <strong>100%</strong> atau <strong>Actual Size</strong> agar ukuran fisik KTP tepat 85.6mm x 53.98mm.</li>
            </ul>
          </div>
        </div>

        <div className="p-5 bg-slate-900 border-t border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-xs sm:text-sm shadow-lg shadow-blue-600/20 transition-all cursor-pointer"
          >
            Saya Mengerti & Siap Mencetak
          </button>
        </div>
      </div>
    </div>
  );
};
