export type GridPreset = '1x1' | '2x2' | '2x3' | '2x4' | '2x5';

export type CardLayoutMode = 
  | 'front-only'                 // Hanya KTP bagian depan
  | 'front-back-horizontal'      // KTP Depan & Belakang bersebelahan (Kanan-Kiri)
  | 'front-back-vertical'        // KTP Depan & Belakang Atas-Bawah
  | 'duplex-guide';              // Mode Panduan Cetak Bolak-Balik 2 Tahap

export type ColorMode = 
  | 'original'       // Warna Asli Foto
  | 'sharp-color'    // Tajam Warna (Koreksi teks agar jelas di cetak warna)
  | 'grayscale'      // Keabu-abuan Halus
  | 'photocopy-bw';  // Fotokopi Hitam Putih Pekat (Threshold kontras tinggi khas mesin fotokopi)

export interface KTPImageState {
  originalSrc: string;
  processedSrc: string;
  rotation: number;
  brightness: number; // -100 to 100
  contrast: number;   // -100 to 100
  threshold: number;  // 0 to 255 (for photocopy mode)
  crop?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
}

export interface AppSettings {
  gridPreset: GridPreset;
  customColumns: number;
  customRows: number;
  layoutMode: CardLayoutMode;
  colorMode: ColorMode;
  cardGapMm: number;
  showCutLines: boolean;
  paperOrientation: 'portrait' | 'landscape';
  epsonMarginSafe: boolean; // Memberi margin aman 8mm-10mm agar tidak terpotong di Epson L3210
}
