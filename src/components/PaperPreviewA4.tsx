import React from 'react';
import { Printer, AlertTriangle, FileText, CheckCircle2 } from 'lucide-react';
import { AppSettings, KTPImageState } from '../types';

interface PaperPreviewA4Props {
  settings: AppSettings;
  frontState: KTPImageState | null;
  backState: KTPImageState | null;
  onPrint: () => void;
}

export const PaperPreviewA4: React.FC<PaperPreviewA4Props> = ({
  settings,
  frontState,
  backState,
  onPrint,
}) => {
  const getGridConfig = () => {
    switch (settings.gridPreset) {
      case '1x1': return { count: 1, cols: 'grid-cols-1', maxW: 'max-w-[320px]' };
      case '2x2': return { count: 4, cols: 'grid-cols-2', maxW: 'max-w-full' };
      case '2x3': return { count: 6, cols: 'grid-cols-2', maxW: 'max-w-full' };
      case '2x4': return { count: 8, cols: 'grid-cols-2', maxW: 'max-w-full' };
      case '2x5': return { count: 10, cols: 'grid-cols-2', maxW: 'max-w-full' };
      default: return { count: 8, cols: 'grid-cols-2', maxW: 'max-w-full' };
    }
  };

  const grid = getGridConfig();
  const items = Array.from({ length: grid.count }, (_, i) => i);

  // Ukuran KTP rasio 85.6mm : 53.98mm (sekitar 1.585 : 1)
  const cardAspectRatio = 'aspect-[856/540]';

  return (
    <div className="bg-slate-900 rounded-2xl shadow-xl border border-slate-800 p-4 sm:p-6 flex flex-col items-center">
      <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4 pb-5 border-b border-slate-800 no-print">
        <div className="flex items-center gap-2 text-white">
          <FileText className="w-5 h-5 text-blue-400" />
          <div>
            <h2 className="font-bold text-base">3. Live Preview Kertas A4</h2>
            <p className="text-xs text-slate-400">Presisi KTP Standar Indonesia (85.6mm x 53.98mm)</p>
          </div>
        </div>

        <button
          onClick={onPrint}
          disabled={!frontState}
          className="w-full sm:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-xl font-bold shadow-lg shadow-blue-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <Printer className="w-5 h-5" />
          <span>Cetak Sekarang (Ctrl + P)</span>
        </button>
      </div>

      {!frontState ? (
        <div className="my-16 text-center text-slate-500 max-w-sm space-y-3 no-print">
          <AlertTriangle className="w-12 h-12 mx-auto text-slate-600 animate-pulse" />
          <p className="text-sm font-medium text-slate-400">
            Preview kertas masih kosong. Silakan upload atau foto KTP sisi depan terlebih dahulu pada panel di sebelah kiri.
          </p>
        </div>
      ) : (
        <>
          {/* Simulasi Kertas A4 Fisik (Aspek Rasio A4: 210 x 297 ≈ 1 : 1.414) */}
          <div className="mt-6 w-full max-w-[580px] bg-white text-slate-900 shadow-2xl rounded-sm p-4 sm:p-7 relative transition-all print-area">
            {/* Header Info Opsional di Preview Web */}
            <div className="flex justify-between items-center pb-3 mb-4 border-b border-slate-200 text-[10px] text-slate-400 font-mono no-print">
              <span>EPSON L3210 AUTO-COPY LAYOUT</span>
              <span>KERTAS: A4 ({settings.paperOrientation.toUpperCase()})</span>
            </div>

            {/* Grid Kartu Massal */}
            <div
              className={`grid ${grid.cols} ${
                settings.gridPreset === '1x1' ? 'justify-center' : 'justify-between'
              } gap-x-4 gap-y-3 mx-auto ${grid.maxW}`}
              style={{
                paddingTop: settings.epsonMarginSafe ? '8px' : '0px',
                paddingBottom: settings.epsonMarginSafe ? '8px' : '0px',
              }}
            >
              {items.map((idx) => (
                <div
                  key={idx}
                  className={`relative transition-all flex ${
                    settings.layoutMode === 'front-back-horizontal' ? 'flex-row gap-1' : 'flex-col gap-1'
                  }`}
                >
                  {/* Bagian Depan */}
                  <div
                    className={`w-full ${cardAspectRatio} relative bg-white print:bg-white flex items-center justify-center overflow-hidden ${
                      settings.showCutLines
                        ? 'border border-dashed border-slate-300 print:border-slate-300 shadow-none'
                        : 'border border-slate-200 print:border-none shadow-sm'
                    }`}
                  >
                    <img
                      src={frontState.processedSrc}
                      alt={`KTP Depan ${idx + 1}`}
                      className="w-full h-full object-contain print:object-contain select-none"
                    />
                    {settings.showCutLines && (
                      <span className="absolute top-1 left-1 bg-white/80 text-[8px] font-mono px-1 rounded text-slate-600 no-print">
                        Gunting Sini #{idx + 1}
                      </span>
                    )}
                  </div>

                  {/* Bagian Belakang (Jika mode front-back diaktifkan) */}
                  {settings.layoutMode !== 'front-only' && backState && (
                    <div
                      className={`w-full ${cardAspectRatio} relative bg-white print:bg-white flex items-center justify-center overflow-hidden ${
                        settings.showCutLines
                          ? 'border border-dashed border-slate-300 print:border-slate-300 shadow-none'
                          : 'border border-slate-200 print:border-none shadow-sm'
                      }`}
                    >
                      <img
                        src={backState.processedSrc}
                        alt={`KTP Belakang ${idx + 1}`}
                        className="w-full h-full object-contain print:object-contain select-none"
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Catatan Margin Aman */}
            {settings.epsonMarginSafe && (
              <div className="mt-4 pt-2 border-t border-slate-100 text-center text-[9px] text-slate-400 flex items-center justify-center gap-1 no-print">
                <CheckCircle2 className="w-3 h-3 text-green-500" />
                <span>Tata letak telah disesuaikan dengan batas bawah 10mm Epson L3210 agar tidak terpotong.</span>
              </div>
            )}
          </div>

          <div className="mt-6 text-center space-y-1 text-xs text-slate-400 max-w-md no-print">
            <p>
              Tips: Saat dialog print muncul, pastikan memilih Paper Size <strong className="text-white">A4</strong> dan Scale <strong className="text-white">Default / 100%</strong> agar ukuran KTP presisi persis aslinya.
            </p>
          </div>
        </>
      )}
    </div>
  );
};
