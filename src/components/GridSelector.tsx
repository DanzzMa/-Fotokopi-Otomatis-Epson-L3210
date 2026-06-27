import React from 'react';
import { Grid, LayoutTemplate, Scissors, ShieldCheck, FileSpreadsheet, Copy } from 'lucide-react';
import { AppSettings, GridPreset, CardLayoutMode } from '../types';

interface GridSelectorProps {
  settings: AppSettings;
  onChangeSettings: (newSettings: Partial<AppSettings>) => void;
  hasBackImage: boolean;
  onOpenDuplexGuide: () => void;
}

export const GridSelector: React.FC<GridSelectorProps> = ({
  settings,
  onChangeSettings,
  hasBackImage,
  onOpenDuplexGuide,
}) => {
  const presets: { id: GridPreset; label: string; count: number; desc: string }[] = [
    { id: '1x1', label: '1 KTP Saja', count: 1, desc: 'Uji coba cetak tunggal' },
    { id: '2x2', label: '4 KTP (2x2)', count: 4, desc: 'Hemat kertas setengah lembar' },
    { id: '2x3', label: '6 KTP (2x3)', count: 6, desc: 'Ukuran proporsional lega' },
    { id: '2x4', label: '8 KTP (2x4)', count: 8, desc: 'Paling umum di fotokopian' },
    { id: '2x5', label: '10 KTP (2x5)', count: 10, desc: 'Maksimal penuh 1 kertas A4' },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 space-y-6">
      <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
        <Grid className="w-5 h-5 text-blue-600" />
        <h2 className="font-bold text-slate-800 text-base">2. Tata Letak & Perbanyak Otomatis</h2>
      </div>

      {/* Preset Duplikasi Massal */}
      <div className="space-y-2.5">
        <label className="text-xs font-semibold text-slate-700 block">
          Pilih Jumlah KTP dalam 1 Lembar Kertas A4:
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
          {presets.map((p) => {
            const isSelected = settings.gridPreset === p.id;
            return (
              <button
                key={p.id}
                onClick={() => onChangeSettings({ gridPreset: p.id })}
                className={`p-3 rounded-xl border text-left flex flex-col justify-between cursor-pointer transition-all ${
                  isSelected
                    ? 'border-blue-600 bg-blue-600 text-white shadow-md shadow-blue-600/20'
                    : 'border-slate-200 hover:border-slate-300 bg-slate-50 text-slate-700'
                }`}
              >
                <div>
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-sm">{p.label}</span>
                    <Copy className={`w-3.5 h-3.5 ${isSelected ? 'text-blue-200' : 'text-slate-400'}`} />
                  </div>
                  <span className={`text-[10px] block mt-1 leading-snug ${isSelected ? 'text-blue-100' : 'text-slate-500'}`}>
                    {p.desc}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mode Tata Letak Kartu */}
      <div className="space-y-2.5 pt-2 border-t border-slate-100">
        <label className="text-xs font-semibold text-slate-700 block">
          Mode Sisi KTP (Depan & Belakang):
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {[
            { id: 'front-only', label: 'Depan Saja', desc: 'Hanya mencetak sisi depan' },
            { id: 'front-back-horizontal', label: 'Jejer Kiri-Kanan', desc: 'Depan & Belakang bersebelahan' },
            { id: 'front-back-vertical', label: 'Jejer Atas-Bawah', desc: 'Depan di atas, belakang di bawah' },
          ].map((mode) => (
            <button
              key={mode.id}
              onClick={() => onChangeSettings({ layoutMode: mode.id as CardLayoutMode })}
              disabled={mode.id !== 'front-only' && !hasBackImage}
              className={`p-3 rounded-xl border text-left flex flex-col justify-between cursor-pointer transition-all ${
                settings.layoutMode === mode.id
                  ? 'border-blue-600 bg-blue-50 text-blue-900 ring-2 ring-blue-600/20'
                  : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700 disabled:opacity-50 disabled:cursor-not-allowed'
              }`}
            >
              <div className="flex items-center gap-1.5 font-semibold text-xs">
                <LayoutTemplate className="w-4 h-4 text-blue-600 shrink-0" />
                <span>{mode.label}</span>
              </div>
              <span className="text-[10px] text-slate-500 mt-1">
                {!hasBackImage && mode.id !== 'front-only' ? '(Upload sisi belakang dulu)' : mode.desc}
              </span>
            </button>
          ))}
        </div>

        {hasBackImage && (
          <div className="bg-amber-50 border border-amber-200/80 rounded-xl p-3 flex items-center justify-between mt-2">
            <div className="flex items-center gap-2 text-amber-900 text-xs font-medium">
              <FileSpreadsheet className="w-4 h-4 text-amber-600 shrink-0" />
              <span>Ingin mencetak bolak-balik dalam 1 kertas persis seperti KTP asli?</span>
            </div>
            <button
              onClick={onOpenDuplexGuide}
              className="bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold px-3 py-1.5 rounded-lg shrink-0 cursor-pointer shadow-sm transition-all"
            >
              Lihat Panduan 2 Tahap
            </button>
          </div>
        )}
      </div>

      {/* Printer Safe Margins & Cut Lines */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
        <label className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200 cursor-pointer hover:bg-slate-100 transition-all">
          <input
            type="checkbox"
            checked={settings.epsonMarginSafe}
            onChange={(e) => onChangeSettings({ epsonMarginSafe: e.target.checked })}
            className="mt-1 rounded accent-blue-600 w-4 h-4"
          />
          <div className="space-y-0.5">
            <span className="text-xs font-semibold text-slate-800 flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-green-600" /> Margin Aman Epson L3210 (10mm)
            </span>
            <p className="text-[10px] text-slate-500">
              Mencegah KTP terpotong di tepi bawah/atas karena Epson L3210 tidak mendukung borderless A4.
            </p>
          </div>
        </label>

        <label className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200 cursor-pointer hover:bg-slate-100 transition-all">
          <input
            type="checkbox"
            checked={settings.showCutLines}
            onChange={(e) => onChangeSettings({ showCutLines: e.target.checked })}
            className="mt-1 rounded accent-blue-600 w-4 h-4"
          />
          <div className="space-y-0.5">
            <span className="text-xs font-semibold text-slate-800 flex items-center gap-1">
              <Scissors className="w-4 h-4 text-blue-600" /> Garis Bantu Potong Gunting
            </span>
            <p className="text-[10px] text-slate-500">
              Menampilkan garis putus-putus tipis di sekeliling KTP agar mudah digunting/cutter rapi.
            </p>
          </div>
        </label>
      </div>
    </div>
  );
};
