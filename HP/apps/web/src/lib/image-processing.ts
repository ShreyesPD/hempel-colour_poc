import { IMAGE_LIMITS } from '@hempel/shared/constants';

export interface ProcessedImage {
  url: string;
  width: number;
  height: number;
  originalWidth: number;
  originalHeight: number;
  wasResized: boolean;
}

export class ImageTooSmallError extends Error {
  constructor(
    public readonly width: number,
    public readonly height: number,
  ) {
    super(
      `Image is too small (${width}x${height}). Minimum size is ${IMAGE_LIMITS.MIN_WIDTH}x${IMAGE_LIMITS.MIN_HEIGHT}.`,
    );
    this.name = 'ImageTooSmallError';
  }
}

export async function processImage(file: File): Promise<ProcessedImage> {
  // 1. EXIF auto-rotation (browser handles orientation via 'from-image')
  const bitmap = await createImageBitmap(file, {
    imageOrientation: 'from-image',
  });

  const originalWidth = bitmap.width;
  const originalHeight = bitmap.height;

  // 2. Dimension validation
  if (
    bitmap.width < IMAGE_LIMITS.MIN_WIDTH ||
    bitmap.height < IMAGE_LIMITS.MIN_HEIGHT
  ) {
    bitmap.close();
    throw new ImageTooSmallError(bitmap.width, bitmap.height);
  }

  // 3. Resize if exceeds MAX_WORKING_RESOLUTION
  const maxDim = IMAGE_LIMITS.MAX_WORKING_RESOLUTION;
  let targetW = bitmap.width;
  let targetH = bitmap.height;
  let wasResized = false;

  if (Math.max(targetW, targetH) > maxDim) {
    const ratio = maxDim / Math.max(targetW, targetH);
    targetW = Math.round(targetW * ratio);
    targetH = Math.round(targetH * ratio);
    wasResized = true;
  }

  // 4. Draw to OffscreenCanvas -> Blob -> Object URL
  const oc = new OffscreenCanvas(targetW, targetH);
  const ctx = oc.getContext('2d');
  if (!ctx) {
    bitmap.close();
    throw new Error('Failed to get 2D context from OffscreenCanvas');
  }

  ctx.drawImage(bitmap, 0, 0, targetW, targetH);
  bitmap.close();

  const blob = await oc.convertToBlob({ type: 'image/jpeg', quality: 0.92 });
  const url = URL.createObjectURL(blob);

  return {
    url,
    width: targetW,
    height: targetH,
    originalWidth,
    originalHeight,
    wasResized,
  };
}
