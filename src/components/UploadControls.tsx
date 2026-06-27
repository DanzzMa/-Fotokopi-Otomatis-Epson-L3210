import React, { useRef } from 'react';
import { Upload, Camera, RotateCw, Trash2, Sliders, Sun, Contrast, Layers, Scissors, Sparkles } from 'lucide-react';
import { ColorMode, KTPImageState } from '../types';

interface UploadControlsProps {
  frontState: KTPImageState | null;
  backState: KTPImageState | null;
  onUploadFront: (file: File) => void;
  onUploadBack: (file: File) => void;
  onRotateFront: () => void;
  onRotateBack: () => void;
  onRemoveFront: () => void;
  onRemoveBack: () => void;
  colorMode: ColorMode;
  onChangeColorMode: (mode: ColorMode) => void;
  brightness: number;
  onChangeBrightness: (val: number) => void;
  contrast: number;
  onChangeContrast: (val: number) => void;
  threshold: number;
  onChangeThreshold: (val: number) => void;
  onOpenCamModal: (target: 'front' | 'back') => void;
  onAutoCrop: (target: 'front' | 'back') => void;
  onOpenCropModal: (target: 'front' | 'back') => void;
}

export const UploadControls: React.FC<UploadControlsProps> = ({
  frontState,
  backState,
  onUploadFront,
  onUploadBack,
  onRotateFront,
  onRotateBack,
  onRemoveFront,
  onRemoveBack,
  colorMode,
  onChangeColorMode,
  brightness,
  onChangeBrightness,
  contrast,
  onChangeContrast,
  threshold,
  onChangeThreshold,
  onOpenCamModal,
  onAutoCrop,
  onOpenCropModal,
}) => {
  const frontInputRef = useRef<HTMLInputElement>(null);
  const backInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, target: 'front' | 'back') => {
    if (e.target.files && e.target.files[0]) {
      if (target === 'front') onUploadFront(e.target.files[0]);
      else onUploadBack(e.target.files[0]);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 space-y-6">
      <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
        <Upload className="w-5 h-5 text-blue-600" />
        <h2 className="font-bold text-slate-800 text-base">1. Upload atau Foto KTP</h2>
      </div>

      {/* Upload Slot Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Slot Depan */}
        <div className="border-2 border-dashed border-slate-300 hover:border-blue-500 rounded-xl p-4 transition-all bg-slate-50 flex flex-col items-center justify-center min-h-[160px] relative">
          <span className="text-xs font-semibold text-slate-500 bg-slate-200 px-2 py-0.5 rounded uppercase tracking-wider absolute top-3 left-3">
            Sisi Depan
          </span>
          {frontState ? (
            <div className="w-full flex flex-col items-center pt-6">
              <div className="relative rounded-lg overflow-hidden border border-slate-300 shadow-sm max-h-[120px]">
                <img src={frontState.processedSrc} alt="KTP Depan" className="object-contain h-28 w-auto" />
              </div>
              <div className="flex flex-wrap gap-1.5 mt-3 w-full justify-center">
                <button
                  onClick={() => onAutoCrop('front')}
                  className="px-2 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer shadow-sm"
                  title="Potong background otomatis"
                >
                  <Sparkles className="w-3.5 h-3.5" /> Auto-Crop
                </button>
                <button
                  onClick={() => onOpenCropModal('front')}
                  className="px-2 py-1.5 bg-slate-800 hover:bg-slate-900 text-white rounded-lg text-xs font-medium flex items-center gap-1 cursor-pointer"
                >
                  <Scissors className="w-3.5 h-3.5" /> Potong
                </button>
                <button
                  onClick={onRotateFront}
                  className="p-1.5 bg-slate-200 hover:bg-slate-300 rounded-lg text-slate-700 text-xs flex items-center gap-1 cursor-pointer"
                  title="Putar 90 derajat"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => frontInputRef.current?.click()}
                  className="p-1.5 bg-blue-100 hover:bg-blue-200 rounded-lg text-blue-700 text-xs flex items-center gap-1 cursor-pointer"
                >
                  Ganti
                </button>
                <button
                  onClick={onRemoveFront}
                  className="p-1.5 bg-red-100 hover:bg-red-200 rounded-lg text-red-700 text-xs flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center space-y-3 py-4">
              <div className="flex justify-center gap-3">
                <button
                  onClick={() => frontInputRef.current?.click()}
                  className="flex flex-col items-center gap-1.5 px-3.5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-medium shadow-sm transition-all cursor-pointer"
                >
                  <Upload className="w-4 h-4" /> Upload File
                </button>
                <button
                  onClick={() => onOpenCamModal('front')}
                  className="flex flex-col items-center gap-1.5 px-3.5 py-2.5 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-medium shadow-sm transition-all cursor-pointer"
                >
                  <Camera className="w-4 h-4" /> Kamera HP/PC
                </button>
              </div>
              <p className="text-[11px] text-slate-400">Format JPG, PNG atau Foto Langsung</p>
            </div>
          )}
          <input ref={frontInputRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleFileChange(e, 'front')} />
        </div>

        {/* Slot Belakang */}
        <div className="border-2 border-dashed border-slate-300 hover:border-blue-500 rounded-xl p-4 transition-all bg-slate-50 flex flex-col items-center justify-center min-h-[160px] relative">
          <span className="text-xs font-semibold text-slate-500 bg-slate-200 px-2 py-0.5 rounded uppercase tracking-wider absolute top-3 left-3">
            Sisi Belakang (Opsional)
          </span>
          {backState ? (
            <div className="w-full flex flex-col items-center pt-6">
              <div className="relative rounded-lg overflow-hidden border border-slate-300 shadow-sm max-h-[120px]">
                <img src={backState.processedSrc} alt="KTP Belakang" className="object-contain h-28 w-auto" />
              </div>
              <div className="flex flex-wrap gap-1.5 mt-3 w-full justify-center">
                <button
                  onClick={() => onAutoCrop('back')}
                  className="px-2 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer shadow-sm"
                  title="Potong background otomatis"
                >
                  <Sparkles className="w-3.5 h-3.5" /> Auto-Crop
                </button>
                <button
                  onClick={() => onOpenCropModal('back')}
                  className="px-2 py-1.5 bg-slate-800 hover:bg-slate-900 text-white rounded-lg text-xs font-medium flex items-center gap-1 cursor-pointer"
                >
                  <Scissors className="w-3.5 h-3.5" /> Potong
                </button>
                <button
                  onClick={onRotateBack}
                  className="p-1.5 bg-slate-200 hover:bg-slate-300 rounded-lg text-slate-700 text-xs flex items-center gap-1 cursor-pointer"
                  title="Putar 90 derajat"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => backInputRef.current?.click()}
                  className="p-1.5 bg-blue-100 hover:bg-blue-200 rounded-lg text-blue-700 text-xs flex items-center gap-1 cursor-pointer"
                >
                  Ganti
                </button>
                <button
                  onClick={onRemoveBack}
                  className="p-1.5 bg-red-100 hover:bg-red-200 rounded-lg text-red-700 text-xs flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center space-y-3 py-4">
              <div className="flex justify-center gap-3">
                <button
                  onClick={() => backInputRef.current?.click()}
                  className="flex flex-col items-center gap-1.5 px-3.5 py-2.5 bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 rounded-xl text-xs font-medium transition-all cursor-pointer"
                >
                  <Upload className="w-4 h-4" /> Upload Sisi Belakang
                </button>
                <button
                  onClick={() => onOpenCamModal('back')}
                  className="flex flex-col items-center gap-1.5 px-3.5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 rounded-xl text-xs font-medium transition-all cursor-pointer"
                >
                  <Camera className="w-4 h-4" /> Kamera
                </button>
              </div>
              <p className="text-[11px] text-slate-400">Untuk mode cetak bolak-balik / berdampingan</p>
            </div>
          )}
          <input ref={backInputRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleFileChange(e, 'back')} />
        </div>
      </div>

      {/* Efek Fotokopi & Koreksi Kontras */}
      <div className="space-y-4 pt-2 border-t border-slate-100">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
          <Layers className="w-4 h-4 text-blue-600" />
          <span>Filter Mesin Fotokopi & Warna</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {[
            { id: 'original', label: 'Warna Asli', desc: 'Foto standar' },
            { id: 'sharp-color', label: 'Tajam Warna', desc: 'Teks lebih jelas' },
            { id: 'grayscale', label: 'Grayscale', desc: 'Abu halus hemat tinta' },
            { id: 'photocopy-bw', label: 'Fotokopi Pekat', desc: 'Khas mesin fotokopi BW' },
          ].map((mode) => (
            <button
              key={mode.id}
              onClick={() => onChangeColorMode(mode.id as ColorMode)}
              className={`p-2.5 rounded-xl border text-left flex flex-col justify-between cursor-pointer transition-all ${
                colorMode === mode.id
                  ? 'border-blue-600 bg-blue-50/70 text-blue-900 ring-2 ring-blue-600/20'
                  : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
              }`}
            >
              <span className="font-semibold text-xs">{mode.label}</span>
              <span className="text-[10px] text-slate-500 mt-1 leading-tight">{mode.desc}</span>
            </button>
          ))}
        </div>

        {/* Sliders Kecerahan & Kontras */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-medium text-slate-700">
              <span className="flex items-center gap-1"><Sun className="w-3.5 h-3.5 text-amber-500" /> Kecerahan</span>
              <span className="font-mono">{brightness > 0 ? `+${brightness}` : brightness}</span>
            </div>
            <input
              type="range"
              min="-60"
              max="60"
              value={brightness}
              onChange={(e) => onChangeBrightness(Number(e.target.value))}
              className="w-full accent-blue-600 h-1.5 bg-slate-300 rounded-lg cursor-pointer"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-medium text-slate-700">
              <span className="flex items-center gap-1"><Contrast className="w-3.5 h-3.5 text-blue-600" /> Kontras Teks</span>
              <span className="font-mono">{contrast > 0 ? `+${contrast}` : contrast}</span>
            </div>
            <input
              type="range"
              min="-60"
              max="80"
              value={contrast}
              onChange={(e) => onChangeContrast(Number(e.target.value))}
              className="w-full accent-blue-600 h-1.5 bg-slate-300 rounded-lg cursor-pointer"
            />
          </div>

          {colorMode === 'photocopy-bw' && (
            <div className="sm:col-span-2 space-y-1.5 pt-2 border-t border-slate-200">
              <div className="flex justify-between text-xs font-medium text-slate-700">
                <span className="flex items-center gap-1"><Sliders className="w-3.5 h-3.5 text-purple-600" /> Kepekatan Tinta Fotokopi (Threshold)</span>
                <span className="font-mono">{threshold}</span>
              </div>
              <input
                type="range"
                min="80"
                max="210"
                value={threshold}
                onChange={(e) => onChangeThreshold(Number(e.target.value))}
                className="w-full accent-purple-600 h-1.5 bg-slate-300 rounded-lg cursor-pointer"
              />
              <p className="text-[10px] text-slate-400">Geser ke kanan jika cetakan terlalu pudar, ke kiri jika terlalu hitam gelap.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
