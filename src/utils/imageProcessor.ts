import { ColorMode } from '../types';

/**
 * Memproses gambar KTP menggunakan HTML5 Canvas untuk memberikan efek
 * Mesin Fotokopi asli (kontras tinggi hitam-putih, penajaman teks, atau grayscale).
 */
export async function processKTPImage(
  imageSrc: string,
  colorMode: ColorMode,
  brightness: number,
  contrast: number,
  threshold: number = 140
): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Gagal mendapatkan konteks Canvas 2D'));
        return;
      }

      canvas.width = img.width;
      canvas.height = img.height;

      // Draw original image
      ctx.drawImage(img, 0, 0);

      if (colorMode === 'original' && brightness === 0 && contrast === 0) {
        resolve(canvas.toDataURL('image/jpeg', 0.92));
        return;
      }

      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imgData.data;

      // Hitung faktor kontras (-100 to 100) -> rumus standar 259 * (C + 255) / (255 * (259 - C))
      const factor = (259 * (contrast + 255)) / (255 * (259 - contrast));

      for (let i = 0; i < data.length; i += 4) {
        let r = data[i];
        let g = data[i + 1];
        let b = data[i + 2];

        // 1. Kecerahan (Brightness)
        if (brightness !== 0) {
          r += brightness;
          g += brightness;
          b += brightness;
        }

        // 2. Kontras (Contrast)
        if (contrast !== 0) {
          r = factor * (r - 128) + 128;
          g = factor * (g - 128) + 128;
          b = factor * (b - 128) + 128;
        }

        // Batasi rentang 0 - 255
        r = Math.max(0, Math.min(255, r));
        g = Math.max(0, Math.min(255, g));
        b = Math.max(0, Math.min(255, b));

        // 3. Efek Mode Warna
        if (colorMode === 'grayscale') {
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;
          data[i] = lum;
          data[i + 1] = lum;
          data[i + 2] = lum;
        } else if (colorMode === 'photocopy-bw') {
          // Efek mesin fotokopi hitam putih kontras tajam (Binarization Threshold)
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;
          const bw = lum >= threshold ? 255 : 0;
          data[i] = bw;
          data[i + 1] = bw;
          data[i + 2] = bw;
        } else if (colorMode === 'sharp-color') {
          // Penajaman sederhana saturasi & kontras warna untuk cetak printer tinta (Epson L3210)
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;
          data[i] = Math.max(0, Math.min(255, r + (r - lum) * 0.35));
          data[i + 1] = Math.max(0, Math.min(255, g + (g - lum) * 0.35));
          data[i + 2] = Math.max(0, Math.min(255, b + (b - lum) * 0.35));
        } else {
          data[i] = r;
          data[i + 1] = g;
          data[i + 2] = b;
        }
      }

      ctx.putImageData(imgData, 0, 0);
      resolve(canvas.toDataURL('image/jpeg', 0.92));
    };

    img.onerror = () => reject(new Error('Gagal memuat gambar KTP'));
    img.src = imageSrc;
  });
}
