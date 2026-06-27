import React, { useState } from 'react';
import { Scissors, X, Check, RefreshCw } from 'lucide-react';

interface CropModalProps {
  isOpen: boolean;
  imageSrc: string;
  side: 'front' | 'back';
  onClose: () => void;
  onApplyCrop: (normX: number, normY: number, normW: number, normH: number) => void;
  onAutoCrop: () => void;
}

export const CropModal: React.FC<CropModalProps> = ({
  isOpen,
  imageSrc,
  side,
  onClose,
  onApplyCrop,
  onAutoCrop,
}) => {
  // Nilai slider persentase potong dari tiap sisi (0% - 40%)
  const [top, setTop] = useState<number>(5);
  const [bottom, setBottom] = useState<number>(5);
  const [left, setLeft] = useState<number>(5);
  const [right, setRight] = useState<number>(5);

  if (!isOpen) return null;

  const handleApply = () => {
    const normX = left / 100;
    const normY = top / 100;
    const normW = Math.max(0.1, (100 - left - right) / 100);
    const normH = Math.max(0.1, (100 - top - bottom) / 100);
    onApplyCrop(normX, normY, normW, normH);
    onClose();
  };

  const handleReset = () => {
    setTop(0);
    setBottom(0);
    setLeft(0);
    setRight(0);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 animate-fadeIn no-print">
      <div className="bg-slate-900 text-white rounded-2xl border border-slate-800 max-w-xl w-full overflow-hidden shadow-2xl flex flex-col">
        <div className="flex items-center justify-between p-4 border-b border-slate-800 bg-slate-900/95">
          <div className="flex items-center gap-2 font-bold text-sm sm:text-base">
            <Scissors className="w-5 h-5 text-blue-500" />
            <span>Potong Tepi KTP ({side === 'front' ? 'Sisi Depan' : 'Sisi Belakang'})</span>
          </div>
          <button onClick={onClose} className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-6 overflow-y-auto max-h-[80vh]">
          {/* Visual Crop Preview */}
          <div className="relative bg-slate-950 rounded-xl overflow-hidden flex items-center justify-center min-h-[220px] max-h-[300px] border border-slate-800 p-2">
            <div className="relative inline-block max-h-full max-w-full">
              <img src={imageSrc} alt="Crop Source" className="max-h-[260px] w-auto object-contain select-none opacity-40 block mx-auto" />
              
              {/* Overlay Kotak Potongan Aktif */}
              <div
                className="absolute border-2 border-blue-500 bg-transparent shadow-[0_0_0_9999px_rgba(0,0,0,0.65)] pointer-events-none transition-all flex items-center justify-center"
                style={{
                  top: `${top}%`,
                  bottom: `${bottom}%`,
                  left: `${left}%`,
                  right: `${right}%`,
                }}
              >
                <span className="text-[9px] bg-blue-600 font-mono font-bold text-white px-1.5 py-0.5 rounded shadow absolute -top-4 left-1 uppercase">
                  Area Bersih KTP
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between bg-blue-950/40 p-3 rounded-xl border border-blue-500/30">
            <span className="text-xs text-blue-200">Biar praktis, coba potong otomatis dengan kecerdasan algoritma:</span>
            <button
              onClick={() => { onAutoCrop(); onClose(); }}
              className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold transition-all shadow-sm cursor-pointer shrink-0"
            >
              Potong Otomatis (Auto)
            </button>
          </div>

          {/* Slider Pemotong 4 Sisi */}
          <div className="space-y-4 bg-slate-800/60 p-4 rounded-xl border border-slate-700/80">
            <div className="flex justify-between items-center pb-2 border-b border-slate-700 text-xs font-semibold text-slate-300">
              <span>Atur Manual Batas Potong (%)</span>
              <button onClick={handleReset} className="text-blue-400 hover:text-blue-300 flex items-center gap-1 text-[11px] cursor-pointer">
                <RefreshCw className="w-3 h-3" /> Reset
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <div className="flex justify-between text-xs text-slate-400"><span>Atas (Top)</span><span className="font-mono text-white">{top}%</span></div>
                <input type="range" min="0" max="35" value={top} onChange={(e) => setTop(Number(e.target.value))} className="w-full accent-blue-500 h-1.5 bg-slate-700 rounded cursor-pointer" />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-xs text-slate-400"><span>Bawah (Bottom)</span><span className="font-mono text-white">{bottom}%</span></div>
                <input type="range" min="0" max="35" value={bottom} onChange={(e) => setBottom(Number(e.target.value))} className="w-full accent-blue-500 h-1.5 bg-slate-700 rounded cursor-pointer" />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-xs text-slate-400"><span>Kiri (Left)</span><span className="font-mono text-white">{left}%</span></div>
                <input type="range" min="0" max="35" value={left} onChange={(e) => setLeft(Number(e.target.value))} className="w-full accent-blue-500 h-1.5 bg-slate-700 rounded cursor-pointer" />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-xs text-slate-400"><span>Kanan (Right)</span><span className="font-mono text-white">{right}%</span></div>
                <input type="range" min="0" max="35" value={right} onChange={(e) => setRight(Number(e.target.value))} className="w-full accent-blue-500 h-1.5 bg-slate-700 rounded cursor-pointer" />
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 bg-slate-900 border-t border-slate-800 flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-semibold cursor-pointer">
            Batal
          </button>
          <button onClick={handleApply} className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-blue-600/30 cursor-pointer">
            <Check className="w-4 h-4" /> Simpan Potongan
          </button>
        </div>
      </div>
    </div>
  );
};
