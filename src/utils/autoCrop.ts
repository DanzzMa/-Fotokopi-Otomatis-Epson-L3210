/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Deteksi batas tepi kartu KTP otomatis dari foto berlatar belakang.
 * Menggunakan pemindaian piksel Sobel/Threshold untuk menemukan kontras kartu terhadap meja/background.
 */
export async function autoDetectAndCropKTP(imageSrc: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Gagal mendapatkan konteks Canvas'));
        return;
      }

      // Ukuran pemrosesan optimal agar cepat
      const maxDim = 800;
      let scale = 1;
      if (img.width > maxDim || img.height > maxDim) {
        scale = maxDim / Math.max(img.width, img.height);
      }
      const w = Math.floor(img.width * scale);
      const h = Math.floor(img.height * scale);

      canvas.width = w;
      canvas.height = h;
      ctx.drawImage(img, 0, 0, w, h);

      const imgData = ctx.getImageData(0, 0, w, h);
      const data = imgData.data;

      // Hitung rata-rata warna di 4 sudut tepi sebagai referensi warna latar belakang (background meja)
      const cornerSampleRadius = Math.max(5, Math.floor(Math.min(w, h) * 0.05));
      let bgR = 0, bgG = 0, bgB = 0, sampleCount = 0;

      const samplePoint = (px: number, py: number) => {
        const idx = (py * w + px) * 4;
        bgR += data[idx];
        bgG += data[idx + 1];
        bgB += data[idx + 2];
        sampleCount++;
      };

      for (let y = 0; y < cornerSampleRadius; y += 2) {
        for (let x = 0; x < cornerSampleRadius; x += 2) {
          samplePoint(x, y); // Top-Left
          samplePoint(w - 1 - x, y); // Top-Right
          samplePoint(x, h - 1 - y); // Bottom-Left
          samplePoint(w - 1 - x, h - 1 - y); // Bottom-Right
        }
      }

      bgR /= sampleCount;
      bgG /= sampleCount;
      bgB /= sampleCount;

      // Cari bounding box objek yang memiliki perbedaan warna signifikan dari background tepi
      let minX = w, minY = h, maxX = 0, maxY = 0;
      const diffThreshold = 38; // Sensitivitas batas tepi kartu KTP

      for (let y = 0; y < h; y += 2) {
        for (let x = 0; x < w; x += 2) {
          const idx = (y * w + x) * 4;
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];

          // Jarak Euclidean warna piksel terhadap background
          const dist = Math.sqrt(Math.pow(r - bgR, 2) + Math.pow(g - bgG, 2) + Math.pow(b - bgB, 2));

          if (dist > diffThreshold) {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }

      // Validasi jika deteksi terlalu kecil atau gagal, gunakan seluruh gambar dengan sedikit padding
      const boxW = maxX - minX;
      const boxH = maxY - minY;
      if (boxW < w * 0.3 || boxH < h * 0.3 || minX >= maxX || minY >= maxY) {
        // Fallback: kembalikan gambar asli atau crop ringan 5% di tiap sisi
        resolve(cropImageDirect(imageSrc, 0.04, 0.04, 0.92, 0.92));
        return;
      }

      // Beri margin pengaman 2% di dalam koordinat terdeteksi
      const padX = Math.floor(boxW * 0.02);
      const padY = Math.floor(boxH * 0.02);
      const finalMinX = Math.max(0, minX - padX);
      const finalMinY = Math.max(0, minY - padY);
      const finalMaxX = Math.min(w, maxX + padX);
      const finalMaxY = Math.min(h, maxY + padY);

      // Skala balik ke resolusi asli foto
      const normX = finalMinX / w;
      const normY = finalMinY / h;
      const normW = (finalMaxX - finalMinX) / w;
      const normH = (finalMaxY - finalMinY) / h;

      resolve(cropImageDirect(imageSrc, normX, normY, normW, normH));
    };

    img.onerror = () => reject(new Error('Gagal memuat gambar untuk Auto-Crop'));
    img.src = imageSrc;
  });
}

/**
 * Memotong gambar secara proporsional berdasarkan rasio koordinat (0.0 - 1.0).
 */
export async function cropImageDirect(
  imageSrc: string,
  normX: number,
  normY: number,
  normW: number,
  normH: number
): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Gagal mendapatkan konteks Canvas'));
        return;
      }

      const sx = Math.max(0, Math.floor(normX * img.width));
      const sy = Math.max(0, Math.floor(normY * img.height));
      const sw = Math.min(img.width - sx, Math.floor(normW * img.width));
      const sh = Math.min(img.height - sy, Math.floor(normH * img.height));

      canvas.width = sw;
      canvas.height = sh;
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);

      resolve(canvas.toDataURL('image/jpeg', 0.95));
    };
    img.onerror = () => reject(new Error('Gagal memproses pemotongan gambar'));
    img.src = imageSrc;
  });
}
