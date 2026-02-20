import { describe, expect, it, vi, beforeEach } from 'vitest';
import { renderHook } from '@testing-library/react';
import { Canvas } from 'fabric';
import { useCanvasInteractions } from '../use-canvas-interactions';
import { useVisualizerStore } from '../../stores/visualizer-store';

// Mock the store's processImage dependency
vi.mock('../../lib/image-processing', () => ({
  processImage: vi.fn(async () => ({
    url: 'blob:http://localhost/processed',
    width: 1024,
    height: 768,
    originalWidth: 1024,
    originalHeight: 768,
    wasResized: false,
  })),
}));

describe('useCanvasInteractions', () => {
  let mockCanvas: Canvas;

  beforeEach(() => {
    vi.clearAllMocks();
    useVisualizerStore.getState().reset();
    mockCanvas = new Canvas(undefined);
  });

  it('initializes without error', () => {
    const fabricRef = { current: mockCanvas };
    expect(() => {
      renderHook(() => useCanvasInteractions(fabricRef));
    }).not.toThrow();
  });

  it('handles null fabricRef gracefully', () => {
    const fabricRef = { current: null };
    expect(() => {
      renderHook(() => useCanvasInteractions(fabricRef));
    }).not.toThrow();
  });

  it('cleans up on unmount', () => {
    const fabricRef = { current: mockCanvas };
    const { unmount } = renderHook(() => useCanvasInteractions(fabricRef));
    expect(() => unmount()).not.toThrow();
  });
});
