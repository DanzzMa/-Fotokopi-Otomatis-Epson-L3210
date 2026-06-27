import React, { useState, useEffect } from 'react';
import { HeaderInfo } from './components/HeaderInfo';
import { UploadControls } from './components/UploadControls';
import { GridSelector } from './components/GridSelector';
import { PaperPreviewA4 } from './components/PaperPreviewA4';
import { CameraModal } from './components/CameraModal';
import { PrintGuideModal } from './components/PrintGuideModal';
import { CropModal } from './components/CropModal';
import { AppSettings, ColorMode, KTPImageState } from './types';
import { processKTPImage } from './utils/imageProcessor';
import { autoDetectAndCropKTP, cropImageDirect } from './utils/autoCrop';
import { Layers, ShieldAlert, Sparkles, Printer } from 'lucide-react';

export default function App() {
  const [settings, setSettings] = useState<AppSettings>({
    gridPreset: '2x4', // Default 8 KTP
    customColumns: 2,
    customRows: 4,
    layoutMode: 'front-back-horizontal',
    colorMode: 'photocopy-bw', // Default efek hitam putih kontras tajam mesin fotokopi
    cardGapMm: 4,
    showCutLines: true,
    paperOrientation: 'portrait',
    epsonMarginSafe: true,
  });

  const [frontImage, setFrontImage] = useState<KTPImageState | null>(null);
  const [backImage, setBackImage] = useState<KTPImageState | null>(null);

  const [cameraModal, setCameraModal] = useState<{ isOpen: boolean; target: 'front' | 'back' }>({
    isOpen: false,
    target: 'front',
  });
  const [cropModal, setCropModal] = useState<{ isOpen: boolean; target: 'front' | 'back' }>({
    isOpen: false,
    target: 'front',
  });
  const [isDuplexGuideOpen, setIsDuplexGuideOpen] = useState<boolean>(false);

  // Efek memproses ulang gambar ketika kecerahan/kontras/threshold/mode warna berubah
  useEffect(() => {
    if (frontImage) {
      updateProcessedImage(frontImage, 'front');
    }
  }, [settings.colorMode]);

  useEffect(() => {
    if (backImage) {
      updateProcessedImage(backImage, 'back');
    }
  }, [settings.colorMode]);

  const updateProcessedImage = async (imgState: KTPImageState, side: 'front' | 'back') => {
    try {
      const processed = await processKTPImage(
        imgState.originalSrc,
        settings.colorMode,
        imgState.brightness,
        imgState.contrast,
        imgState.threshold
      );
      if (side === 'front') {
        setFrontImage((prev) => (prev ? { ...prev, processedSrc: processed } : null));
      } else {
        setBackImage((prev) => (prev ? { ...prev, processedSrc: processed } : null));
      }
    } catch {
      // Abaikan error pemrosesan canvas
    }
  };

  const handleUploadFile = async (file: File, side: 'front' | 'back') => {
    const reader = new FileReader();
    reader.onload = async (e) => {
      const originalSrc = e.target?.result as string;
      if (originalSrc) {
        const initialState: KTPImageState = {
          originalSrc,
          processedSrc: originalSrc,
          rotation: 0,
          brightness: 0,
          contrast: settings.colorMode === 'photocopy-bw' ? 25 : 0,
          threshold: 140,
        };

        const processed = await processKTPImage(
          initialState.originalSrc,
          settings.colorMode,
          initialState.brightness,
          initialState.contrast,
          initialState.threshold
        );
        initialState.processedSrc = processed;

        if (side === 'front') setFrontImage(initialState);
        else setBackImage(initialState);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRotate = async (side: 'front' | 'back') => {
    const currentState = side === 'front' ? frontImage : backImage;
    if (!currentState) return;

    // Rotate using Canvas
    const img = new Image();
    img.src = currentState.originalSrc;
    img.onload = async () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.height;
      canvas.height = img.width;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.translate(canvas.width / 2, canvas.height / 2);
        ctx.rotate((90 * Math.PI) / 180);
        ctx.drawImage(img, -img.width / 2, -img.height / 2);
        const rotatedSrc = canvas.toDataURL('image/jpeg', 0.95);

        const newState = { ...currentState, originalSrc: rotatedSrc };
        const processed = await processKTPImage(
          rotatedSrc,
          settings.colorMode,
          newState.brightness,
          newState.contrast,
          newState.threshold
        );
        newState.processedSrc = processed;

        if (side === 'front') setFrontImage(newState);
        else setBackImage(newState);
      }
    };
  };

  const handleAutoCrop = async (side: 'front' | 'back') => {
    const currentState = side === 'front' ? frontImage : backImage;
    if (!currentState) return;

    try {
      const croppedSrc = await autoDetectAndCropKTP(currentState.originalSrc);
      const newState = { ...currentState, originalSrc: croppedSrc };
      const processed = await processKTPImage(
        croppedSrc,
        settings.colorMode,
        newState.brightness,
        newState.contrast,
        newState.threshold
      );
      newState.processedSrc = processed;

      if (side === 'front') setFrontImage(newState);
      else setBackImage(newState);
    } catch {
      // Abaikan error deteksi tepi
    }
  };

  const handleManualCropApply = async (normX: number, normY: number, normW: number, normH: number) => {
    const currentState = cropModal.target === 'front' ? frontImage : backImage;
    if (!currentState) return;

    try {
      const croppedSrc = await cropImageDirect(currentState.originalSrc, normX, normY, normW, normH);
      const newState = { ...currentState, originalSrc: croppedSrc };
      const processed = await processKTPImage(
        croppedSrc,
        settings.colorMode,
        newState.brightness,
        newState.contrast,
        newState.threshold
      );
      newState.processedSrc = processed;

      if (cropModal.target === 'front') setFrontImage(newState);
      else setBackImage(newState);
    } catch {
      // Abaikan error pemotongan
    }
  };

  const handleSliderChange = async (val: number, type: 'brightness' | 'contrast' | 'threshold') => {
    if (frontImage) {
      const updated = { ...frontImage, [type]: val };
      const processed = await processKTPImage(updated.originalSrc, settings.colorMode, updated.brightness, updated.contrast, updated.threshold);
      updated.processedSrc = processed;
      setFrontImage(updated);
    }
    if (backImage) {
      const updated = { ...backImage, [type]: val };
      const processed = await processKTPImage(updated.originalSrc, settings.colorMode, updated.brightness, updated.contrast, updated.threshold);
      updated.processedSrc = processed;
      setBackImage(updated);
    }
  };

  const handleTriggerPrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-100 flex flex-col pb-12 selection:bg-blue-500 selection:text-white">
      {/* Header Info & FAQ Solusi Epson L3210 */}
      <HeaderInfo />

      {/* Main Single-Screen Content Grid */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {/* Banner Edukasi Cepat */}
        <div className="mb-6 bg-gradient-to-r from-blue-900/60 via-slate-900 to-indigo-950/60 p-4 sm:p-5 rounded-2xl border border-blue-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg no-print">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-500/20 rounded-xl border border-blue-500/40 shrink-0">
              <Sparkles className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-bold text-white tracking-wide">
                Solusi Fotokopi Otomatis Epson L3210
              </h2>
              <p className="text-xs text-slate-300 mt-0.5">
                Hemat waktu & tinta: 1x upload KTP langsung digandakan otomatis jadi banyak dalam format lembar A4 siap cetak.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs bg-slate-900/80 px-3.5 py-2 rounded-xl border border-slate-700 text-slate-300 shrink-0 self-stretch sm:self-auto justify-center">
            <Layers className="w-4 h-4 text-blue-400" />
            <span>Tanpa Install Aplikasi Tambahan di PC</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* KIRI: Konfigurasi File & Filter & Grid (5 kolom di Desktop) */}
          <div className="lg:col-span-5 space-y-6 no-print">
            <UploadControls
              frontState={frontImage}
              backState={backImage}
              onUploadFront={(f) => handleUploadFile(f, 'front')}
              onUploadBack={(f) => handleUploadFile(f, 'back')}
              onRotateFront={() => handleRotate('front')}
              onRotateBack={() => handleRotate('back')}
              onRemoveFront={() => setFrontImage(null)}
              onRemoveBack={() => setBackImage(null)}
              colorMode={settings.colorMode}
              onChangeColorMode={(mode) => setSettings((s) => ({ ...s, colorMode: mode }))}
              brightness={frontImage?.brightness || 0}
              onChangeBrightness={(val) => handleSliderChange(val, 'brightness')}
              contrast={frontImage?.contrast || 0}
              onChangeContrast={(val) => handleSliderChange(val, 'contrast')}
              threshold={frontImage?.threshold || 140}
              onChangeThreshold={(val) => handleSliderChange(val, 'threshold')}
              onOpenCamModal={(side) => setCameraModal({ isOpen: true, target: side })}
              onAutoCrop={(side) => handleAutoCrop(side)}
              onOpenCropModal={(side) => setCropModal({ isOpen: true, target: side })}
            />

            <GridSelector
              settings={settings}
              onChangeSettings={(newS) => setSettings((prev) => ({ ...prev, ...newS }))}
              hasBackImage={!!backImage}
              onOpenDuplexGuide={() => setIsDuplexGuideOpen(true)}
            />

            {/* Info Tambahan Hemat Tinta */}
            <div className="p-4 bg-slate-900/90 rounded-2xl border border-slate-800 text-xs text-slate-400 space-y-2">
              <div className="flex items-center gap-2 font-semibold text-slate-200">
                <ShieldAlert className="w-4 h-4 text-amber-400" />
                <span>Kenapa Pilih Mode "Fotokopi Pekat"?</span>
              </div>
              <p className="leading-relaxed">
                Mode ini membuang warna background KTP yang bergaris biru/kuning dan hanya mengambil teks serta siluet wajah menjadi hitam pekat (Thresholding). Hasil cetakan di Epson L3210 akan <strong className="text-slate-200">sangat tajam terbaca seperti mesin fotokopi besar</strong> sekaligus menghemat tinta hitam hingga 70%.
              </p>
            </div>
          </div>

          {/* KANAN: Live Preview Lembar Kertas A4 & Cetak (7 kolom di Desktop) */}
          <div className="lg:col-span-7 sticky top-4">
            <PaperPreviewA4
              settings={settings}
              frontState={frontImage}
              backState={backImage}
              onPrint={handleTriggerPrint}
            />
          </div>
        </div>
      </main>

      {/* Footer Simpel */}
      <footer className="mt-16 text-center text-xs text-slate-500 border-t border-slate-900 pt-6 no-print">
        <div className="flex items-center justify-center gap-2 mb-1">
          <Printer className="w-4 h-4 text-slate-600" />
          <span>KTP Auto Copier Studio &mdash; Solusi Perangkat Lunak Web untuk Printer Epson L3210</span>
        </div>
        <p>Dirancang dengan presisi dimensi KTP standar Indonesia (85.6mm &times; 53.98mm).</p>
      </footer>

      {/* Modals */}
      <CameraModal
        isOpen={cameraModal.isOpen}
        target={cameraModal.target}
        onClose={() => setCameraModal((prev) => ({ ...prev, isOpen: false }))}
        onCapture={(file) => handleUploadFile(file, cameraModal.target)}
      />

      <PrintGuideModal
        isOpen={isDuplexGuideOpen}
        onClose={() => setIsDuplexGuideOpen(false)}
      />

      <CropModal
        isOpen={cropModal.isOpen}
        imageSrc={(cropModal.target === 'front' ? frontImage?.originalSrc : backImage?.originalSrc) || ''}
        side={cropModal.target}
        onClose={() => setCropModal((prev) => ({ ...prev, isOpen: false }))}
        onApplyCrop={handleManualCropApply}
        onAutoCrop={() => handleAutoCrop(cropModal.target)}
      />
    </div>
  );
}
