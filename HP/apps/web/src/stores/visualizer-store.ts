import { create } from 'zustand';
import type { Colour } from '@hempel/shared/types';
import { UNDO_HISTORY_STACK_SIZE } from '@hempel/shared/constants';
import { processImage } from '../lib/image-processing';

export interface Surface {
  id: string;
  label: string;
  colour: Colour | null;
}

interface VisualizerSnapshot {
  surfaces: Surface[];
}

interface VisualizerState {
  imageFile: File | null;
  imageUrl: string | null;
  originalImageUrl: string | null;
  isProcessing: boolean;
  processingError: string | null;
  surfaces: Surface[];
  activeSurfaceId: string | null;
  zoom: number;
  panX: number;
  panY: number;
  showBeforeAfter: boolean;
  isSegmenting: boolean;

  // Undo/redo
  undoStack: VisualizerSnapshot[];
  redoStack: VisualizerSnapshot[];

  // Actions
  setImage: (file: File) => Promise<void>;
  clearImage: () => void;
  addSurface: (surface: Surface) => void;
  setActiveSurface: (id: string | null) => void;
  applySurfaceColour: (surfaceId: string, colour: Colour) => void;
  removeSurface: (id: string) => void;
  setZoom: (zoom: number) => void;
  toggleBeforeAfter: () => void;
  setIsSegmenting: (val: boolean) => void;
  fitToScreen: () => void;
  undo: () => void;
  redo: () => void;
  reset: () => void;
}

function takeSnapshot(state: VisualizerState): VisualizerSnapshot {
  return {
    surfaces: state.surfaces.map((s) => ({ ...s })),
  };
}

export const useVisualizerStore = create<VisualizerState>((set, get) => ({
  imageFile: null,
  imageUrl: null,
  originalImageUrl: null,
  isProcessing: false,
  processingError: null,
  surfaces: [],
  activeSurfaceId: null,
  zoom: 1,
  panX: 0,
  panY: 0,
  showBeforeAfter: false,
  isSegmenting: false,
  undoStack: [],
  redoStack: [],

  setImage: async (file) => {
    set({
      isProcessing: true,
      processingError: null,
    });

    try {
      const originalUrl = URL.createObjectURL(file);
      const processed = await processImage(file);

      set({
        imageFile: file,
        imageUrl: processed.url,
        originalImageUrl: originalUrl,
        isProcessing: false,
        processingError: null,
        surfaces: [],
        activeSurfaceId: null,
        zoom: 1,
        panX: 0,
        panY: 0,
        undoStack: [],
        redoStack: [],
      });
    } catch (err) {
      set({
        isProcessing: false,
        processingError:
          err instanceof Error ? err.message : 'Failed to process image',
      });
    }
  },

  clearImage: () => {
    const { imageUrl, originalImageUrl } = get();
    if (imageUrl) URL.revokeObjectURL(imageUrl);
    if (originalImageUrl) URL.revokeObjectURL(originalImageUrl);
    set({
      imageFile: null,
      imageUrl: null,
      originalImageUrl: null,
      isProcessing: false,
      processingError: null,
      surfaces: [],
      activeSurfaceId: null,
      undoStack: [],
      redoStack: [],
    });
  },

  addSurface: (surface) =>
    set((state) => ({
      surfaces: [...state.surfaces, surface],
      activeSurfaceId: surface.id,
    })),

  setActiveSurface: (id) => set({ activeSurfaceId: id }),

  applySurfaceColour: (surfaceId, colour) =>
    set((state) => {
      const snapshot = takeSnapshot(state);
      return {
        surfaces: state.surfaces.map((s) =>
          s.id === surfaceId ? { ...s, colour } : s,
        ),
        undoStack: [...state.undoStack, snapshot].slice(
          -UNDO_HISTORY_STACK_SIZE,
        ),
        redoStack: [],
      };
    }),

  removeSurface: (id) =>
    set((state) => ({
      surfaces: state.surfaces.filter((s) => s.id !== id),
      activeSurfaceId:
        state.activeSurfaceId === id ? null : state.activeSurfaceId,
    })),

  setZoom: (zoom) => set({ zoom: Math.max(0.25, Math.min(4, zoom)) }),

  toggleBeforeAfter: () =>
    set((state) => ({ showBeforeAfter: !state.showBeforeAfter })),

  setIsSegmenting: (val) => set({ isSegmenting: val }),

  fitToScreen: () => set({ zoom: 1, panX: 0, panY: 0 }),

  undo: () =>
    set((state) => {
      const prev = state.undoStack[state.undoStack.length - 1];
      if (!prev) return state;
      const snapshot = takeSnapshot(state);
      return {
        surfaces: prev.surfaces,
        undoStack: state.undoStack.slice(0, -1),
        redoStack: [...state.redoStack, snapshot],
      };
    }),

  redo: () =>
    set((state) => {
      const next = state.redoStack[state.redoStack.length - 1];
      if (!next) return state;
      const snapshot = takeSnapshot(state);
      return {
        surfaces: next.surfaces,
        redoStack: state.redoStack.slice(0, -1),
        undoStack: [...state.undoStack, snapshot],
      };
    }),

  reset: () => {
    const { imageUrl, originalImageUrl } = get();
    if (imageUrl) URL.revokeObjectURL(imageUrl);
    if (originalImageUrl) URL.revokeObjectURL(originalImageUrl);
    set({
      imageFile: null,
      imageUrl: null,
      originalImageUrl: null,
      isProcessing: false,
      processingError: null,
      surfaces: [],
      activeSurfaceId: null,
      zoom: 1,
      panX: 0,
      panY: 0,
      showBeforeAfter: false,
      isSegmenting: false,
      undoStack: [],
      redoStack: [],
    });
  },
}));
