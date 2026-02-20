import { describe, expect, it, vi, beforeEach } from 'vitest';
import { IMAGE_LIMITS } from '@hempel/shared/constants';
import { processImage, ImageTooSmallError } from '../image-processing';

// Mock browser APIs not available in jsdom
const mockClose = vi.fn();
const mockDrawImage = vi.fn();
const mockConvertToBlob = vi.fn();

function createMockBitmap(width: number, height: number) {
  return { width, height, close: mockClose };
}

const mockGetContext = vi.fn(() => ({ drawImage: mockDrawImage }));

beforeEach(() => {
  vi.clearAllMocks();

  // Default: 1024x768 image
  vi.stubGlobal(
    'createImageBitmap',
    vi.fn(async () => createMockBitmap(1024, 768)),
  );

  mockConvertToBlob.mockResolvedValue(new Blob(['test'], { type: 'image/jpeg' }));

  vi.stubGlobal(
    'OffscreenCanvas',
    class {
      width: number;
      height: number;
      constructor(w: number, h: number) {
        this.width = w;
        this.height = h;
      }
      getContext = mockGetContext;
      convertToBlob = mockConvertToBlob;
    },
  );
});

describe('processImage', () => {
  it('returns correct dimensions for a normal image', async () => {
    const file = new File(['test'], 'room.jpg', { type: 'image/jpeg' });
    const result = await processImage(file);

    expect(result.width).toBe(1024);
    expect(result.height).toBe(768);
    expect(result.originalWidth).toBe(1024);
    expect(result.originalHeight).toBe(768);
    expect(result.wasResized).toBe(false);
    expect(result.url).toMatch(/^blob:/);
  });

  it('resizes image exceeding MAX_WORKING_RESOLUTION', async () => {
    vi.stubGlobal(
      'createImageBitmap',
      vi.fn(async () => createMockBitmap(4096, 3072)),
    );

    const file = new File(['test'], 'large.jpg', { type: 'image/jpeg' });
    const result = await processImage(file);

    const maxDim = IMAGE_LIMITS.MAX_WORKING_RESOLUTION;
    expect(Math.max(result.width, result.height)).toBe(maxDim);
    expect(result.wasResized).toBe(true);
    expect(result.originalWidth).toBe(4096);
    expect(result.originalHeight).toBe(3072);
  });

  it('maintains aspect ratio when resizing', async () => {
    vi.stubGlobal(
      'createImageBitmap',
      vi.fn(async () => createMockBitmap(4000, 2000)),
    );

    const file = new File(['test'], 'wide.jpg', { type: 'image/jpeg' });
    const result = await processImage(file);

    const aspectRatio = result.width / result.height;
    expect(aspectRatio).toBeCloseTo(2.0, 1);
  });

  it('throws ImageTooSmallError for image below minimum dimensions', async () => {
    vi.stubGlobal(
      'createImageBitmap',
      vi.fn(async () => createMockBitmap(320, 240)),
    );

    const file = new File(['test'], 'tiny.jpg', { type: 'image/jpeg' });

    await expect(processImage(file)).rejects.toThrow(ImageTooSmallError);
    await expect(processImage(file)).rejects.toThrow(/too small/i);
  });

  it('includes dimensions in ImageTooSmallError', async () => {
    vi.stubGlobal(
      'createImageBitmap',
      vi.fn(async () => createMockBitmap(400, 300)),
    );

    const file = new File(['test'], 'small.jpg', { type: 'image/jpeg' });

    try {
      await processImage(file);
      expect.fail('Should have thrown');
    } catch (err) {
      expect(err).toBeInstanceOf(ImageTooSmallError);
      expect((err as ImageTooSmallError).width).toBe(400);
      expect((err as ImageTooSmallError).height).toBe(300);
    }
  });

  it('calls createImageBitmap with EXIF orientation option', async () => {
    const file = new File(['test'], 'rotated.jpg', { type: 'image/jpeg' });
    await processImage(file);

    expect(globalThis.createImageBitmap).toHaveBeenCalledWith(file, {
      imageOrientation: 'from-image',
    });
  });

  it('closes the bitmap after processing', async () => {
    const file = new File(['test'], 'room.jpg', { type: 'image/jpeg' });
    await processImage(file);

    expect(mockClose).toHaveBeenCalled();
  });

  it('closes bitmap on validation failure', async () => {
    vi.stubGlobal(
      'createImageBitmap',
      vi.fn(async () => createMockBitmap(100, 100)),
    );

    const file = new File(['test'], 'tiny.jpg', { type: 'image/jpeg' });

    await expect(processImage(file)).rejects.toThrow();
    expect(mockClose).toHaveBeenCalled();
  });

  it('does not resize image at exactly MAX_WORKING_RESOLUTION', async () => {
    const maxDim = IMAGE_LIMITS.MAX_WORKING_RESOLUTION;
    vi.stubGlobal(
      'createImageBitmap',
      vi.fn(async () => createMockBitmap(maxDim, maxDim)),
    );

    const file = new File(['test'], 'exact.jpg', { type: 'image/jpeg' });
    const result = await processImage(file);

    expect(result.wasResized).toBe(false);
    expect(result.width).toBe(maxDim);
    expect(result.height).toBe(maxDim);
  });
});
