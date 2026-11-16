import { ImageQualityAssessment } from '../types';

export function validateImageFile(file: File): { isValid: boolean; error?: string } {
  const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];
  if (!validTypes.includes(file.type.toLowerCase())) {
    return {
      isValid: false,
      error: `Unsupported file type (${file.type || 'unknown'}). Please upload a JPEG, PNG, or WebP photo.`
    };
  }

  const maxSize = 15 * 1024 * 1024; // 15MB
  if (file.size > maxSize) {
    return {
      isValid: false,
      error: `File is too large (${(file.size / (1024 * 1024)).toFixed(1)}MB). Maximum allowed size is 15MB.`
    };
  }

  if (file.size < 800) {
    return {
      isValid: false,
      error: 'File appears corrupt or too small to be a leaf photograph.'
    };
  }

  return { isValid: true };
}

export async function analyzeImageQuality(imageElement: HTMLImageElement): Promise<ImageQualityAssessment> {
  const warnings: string[] = [];
  const { naturalWidth: width, naturalHeight: height } = imageElement;

  if (width < 120 || height < 120) {
    warnings.push('Image resolution is low. Clearer photographs yield higher diagnostic accuracy.');
  }

  const canvas = document.createElement('canvas');
  // Sample at moderate resolution for fast heuristics
  const sampleSize = 128;
  canvas.width = sampleSize;
  canvas.height = sampleSize;
  const ctx = canvas.getContext('2d');

  if (!ctx) {
    return {
      is_valid: true,
      warnings,
      brightness: 128,
      has_vegetation_color: true,
      blur_score: 100,
    };
  }

  ctx.drawImage(imageElement, 0, 0, sampleSize, sampleSize);
  const imgData = ctx.getImageData(0, 0, sampleSize, sampleSize);
  const data = imgData.data;

  let totalLuminance = 0;
  let totalExG = 0;
  const totalPixels = sampleSize * sampleSize;

  const grayMatrix: number[][] = [];
  for (let y = 0; y < sampleSize; y++) {
    grayMatrix[y] = [];
    for (let x = 0; x < sampleSize; x++) {
      const idx = (y * sampleSize + x) * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];

      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      totalLuminance += lum;
      grayMatrix[y][x] = lum;

      // Excess Green Index: 2G - R - B
      const exg = 2 * g - r - b;
      totalExG += exg;
    }
  }

  const avgBrightness = totalLuminance / totalPixels;
  const avgExG = totalExG / totalPixels;

  if (avgBrightness < 35) {
    warnings.push('Low illumination: Photo is dark or in deep shadow. Lighting up the leaf improves confidence.');
  } else if (avgBrightness > 230) {
    warnings.push('Overexposed: Photo has strong glare or flash reflection.');
  }

  // Plant leaves typically possess positive or slightly negative ExG (due to browning/spots)
  // Non-plant subjects like plain walls, carpets, keyboards produce negative ExG
  const hasVegColor = avgExG > -35.0;
  if (!hasVegColor) {
    warnings.push('Non-leaf detected: Photo lacks characteristic foliage green/brown pigmentation.');
  }

  // Focus blur estimation via 3x3 discrete Laplacian variance
  let laplacianSum = 0;
  let laplacianSqSum = 0;
  let lapCount = 0;

  for (let y = 1; y < sampleSize - 1; y++) {
    for (let x = 1; x < sampleSize - 1; x++) {
      const center = grayMatrix[y][x];
      const lap =
        grayMatrix[y - 1][x] +
        grayMatrix[y + 1][x] +
        grayMatrix[y][x - 1] +
        grayMatrix[y][x + 1] -
        4 * center;

      laplacianSum += lap;
      laplacianSqSum += lap * lap;
      lapCount++;
    }
  }

  const lapMean = laplacianSum / lapCount;
  const blurScore = Math.max(0, (laplacianSqSum / lapCount) - (lapMean * lapMean));

  if (blurScore < 45.0) {
    warnings.push('Slight blur detected: Ensure camera is steady and focused on leaf symptoms.');
  }

  return {
    is_valid: true,
    warnings,
    brightness: Math.round(avgBrightness),
    has_vegetation_color: hasVegColor,
    blur_score: Math.round(blurScore * 10) / 10,
  };
}
