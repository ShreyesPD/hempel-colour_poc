import { describe, expect, it, beforeEach, vi } from 'vitest';
import { useVisualizerStore, type Surface } from './visualizer-store';
import { mockColours } from '../test/fixtures';

// Mock processImage to avoid browser API dependencies
vi.mock('../lib/image-processing', () => ({
  processImage: vi.fn(async () => ({
    url: 'blob:http://localhost/processed',
    width: 1024,
    height: 768,
    originalWidth: 1024,
    originalHeight: 768,
    wasResized: false,
  })),
  ImageTooSmallError: class ImageTooSmallError extends Error {
    width: number;
    height: number;
    constructor(w: number, h: number) {
      super(`Image too small (${w}x${h})`);
      this.name = 'ImageTooSmallError';
      this.width = w;
      this.height = h;
    }
  },
}));

const surface1: Surface = { id: 'wall-1', label: 'Left Wall', colour: null };
const surface2: Surface = { id: 'wall-2', label: 'Right Wall', colour: null };

describe('useVisualizerStore', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useVisualizerStore.getState().reset();
  });

  it('starts with no image', () => {
    expect(useVisualizerStore.getState().imageFile).toBeNull();
    expect(useVisualizerStore.getState().imageUrl).toBeNull();
  });

  it('starts with processing state false', () => {
    expect(useVisualizerStore.getState().isProcessing).toBe(false);
    expect(useVisualizerStore.getState().processingError).toBeNull();
  });

  describe('setImage', () => {
    it('sets isProcessing while processing', async () => {
      const file = new File(['test'], 'room.jpg', { type: 'image/jpeg' });
      const promise = useVisualizerStore.getState().setImage(file);

      // isProcessing should be true immediately
      expect(useVisualizerStore.getState().isProcessing).toBe(true);

      await promise;

      expect(useVisualizerStore.getState().isProcessing).toBe(false);
      expect(useVisualizerStore.getState().imageUrl).toBe(
        'blob:http://localhost/processed',
      );
    });

    it('sets processingError on failure', async () => {
      const { processImage } = await import('../lib/image-processing');
      (processImage as ReturnType<typeof vi.fn>).mockRejectedValueOnce(
        new Error('Too small'),
      );

      const file = new File(['test'], 'tiny.jpg', { type: 'image/jpeg' });
      await useVisualizerStore.getState().setImage(file);

      expect(useVisualizerStore.getState().isProcessing).toBe(false);
      expect(useVisualizerStore.getState().processingError).toBe('Too small');
      expect(useVisualizerStore.getState().imageUrl).toBeNull();
    });

    it('resets surfaces and undo/redo stacks on new image', async () => {
      useVisualizerStore.getState().addSurface(surface1);
      expect(useVisualizerStore.getState().surfaces).toHaveLength(1);

      const file = new File(['test'], 'room.jpg', { type: 'image/jpeg' });
      await useVisualizerStore.getState().setImage(file);

      expect(useVisualizerStore.getState().surfaces).toHaveLength(0);
      expect(useVisualizerStore.getState().undoStack).toHaveLength(0);
      expect(useVisualizerStore.getState().redoStack).toHaveLength(0);
    });
  });

  describe('surfaces', () => {
    it('adds surfaces and sets active', () => {
      useVisualizerStore.getState().addSurface(surface1);
      expect(useVisualizerStore.getState().surfaces).toHaveLength(1);
      expect(useVisualizerStore.getState().activeSurfaceId).toBe('wall-1');
    });

    it('removes a surface', () => {
      useVisualizerStore.getState().addSurface(surface1);
      useVisualizerStore.getState().addSurface(surface2);
      useVisualizerStore.getState().removeSurface('wall-1');

      expect(useVisualizerStore.getState().surfaces).toHaveLength(1);
      expect(useVisualizerStore.getState().surfaces[0]?.id).toBe('wall-2');
    });

    it('clears active surface when removed', () => {
      useVisualizerStore.getState().addSurface(surface1);
      useVisualizerStore.getState().setActiveSurface('wall-1');
      useVisualizerStore.getState().removeSurface('wall-1');

      expect(useVisualizerStore.getState().activeSurfaceId).toBeNull();
    });
  });

  describe('colour application', () => {
    it('applies colour to a surface', () => {
      useVisualizerStore.getState().addSurface(surface1);
      const colour = mockColours[0]!;
      useVisualizerStore.getState().applySurfaceColour('wall-1', colour);

      expect(useVisualizerStore.getState().surfaces[0]?.colour).toEqual(
        colour,
      );
    });
  });

  describe('undo/redo', () => {
    it('undoes colour application', () => {
      useVisualizerStore.getState().addSurface(surface1);
      const colour = mockColours[0]!;
      useVisualizerStore.getState().applySurfaceColour('wall-1', colour);

      expect(useVisualizerStore.getState().surfaces[0]?.colour).toEqual(
        colour,
      );

      useVisualizerStore.getState().undo();
      expect(useVisualizerStore.getState().surfaces[0]?.colour).toBeNull();
    });

    it('redoes after undo', () => {
      useVisualizerStore.getState().addSurface(surface1);
      const colour = mockColours[0]!;
      useVisualizerStore.getState().applySurfaceColour('wall-1', colour);
      useVisualizerStore.getState().undo();
      useVisualizerStore.getState().redo();

      expect(useVisualizerStore.getState().surfaces[0]?.colour).toEqual(
        colour,
      );
    });

    it('clears redo stack on new action', () => {
      useVisualizerStore.getState().addSurface(surface1);
      useVisualizerStore.getState().applySurfaceColour('wall-1', mockColours[0]!);
      useVisualizerStore.getState().undo();

      expect(useVisualizerStore.getState().redoStack).toHaveLength(1);

      useVisualizerStore.getState().applySurfaceColour('wall-1', mockColours[1]!);
      expect(useVisualizerStore.getState().redoStack).toHaveLength(0);
    });
  });

  describe('zoom', () => {
    it('sets zoom within bounds', () => {
      useVisualizerStore.getState().setZoom(2);
      expect(useVisualizerStore.getState().zoom).toBe(2);

      useVisualizerStore.getState().setZoom(0.1);
      expect(useVisualizerStore.getState().zoom).toBe(0.25);

      useVisualizerStore.getState().setZoom(10);
      expect(useVisualizerStore.getState().zoom).toBe(4);
    });
  });

  describe('fitToScreen', () => {
    it('resets zoom and pan', () => {
      useVisualizerStore.getState().setZoom(2.5);
      useVisualizerStore.setState({ panX: 100, panY: 200 });

      useVisualizerStore.getState().fitToScreen();

      expect(useVisualizerStore.getState().zoom).toBe(1);
      expect(useVisualizerStore.getState().panX).toBe(0);
      expect(useVisualizerStore.getState().panY).toBe(0);
    });
  });

  describe('before/after', () => {
    it('toggles before/after view', () => {
      expect(useVisualizerStore.getState().showBeforeAfter).toBe(false);
      useVisualizerStore.getState().toggleBeforeAfter();
      expect(useVisualizerStore.getState().showBeforeAfter).toBe(true);
    });
  });
});
