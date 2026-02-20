import { describe, expect, it, vi, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useKeyboardShortcuts } from '../use-keyboard-shortcuts';
import { useVisualizerStore } from '../../stores/visualizer-store';
import { mockColours } from '../../test/fixtures';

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

function fireKeydown(key: string, extra: Partial<KeyboardEventInit> = {}) {
  const event = new KeyboardEvent('keydown', {
    key,
    ctrlKey: true,
    bubbles: true,
    ...extra,
  });
  window.dispatchEvent(event);
}

describe('useKeyboardShortcuts', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useVisualizerStore.getState().reset();
  });

  it('zooms in on Ctrl+=', () => {
    useVisualizerStore.setState({ zoom: 1 });
    renderHook(() => useKeyboardShortcuts());

    act(() => fireKeydown('='));

    expect(useVisualizerStore.getState().zoom).toBe(1.25);
  });

  it('zooms out on Ctrl+-', () => {
    useVisualizerStore.setState({ zoom: 1 });
    renderHook(() => useKeyboardShortcuts());

    act(() => fireKeydown('-'));

    expect(useVisualizerStore.getState().zoom).toBe(0.75);
  });

  it('clamps zoom at maximum', () => {
    useVisualizerStore.setState({ zoom: 4 });
    renderHook(() => useKeyboardShortcuts());

    act(() => fireKeydown('='));

    expect(useVisualizerStore.getState().zoom).toBe(4);
  });

  it('clamps zoom at minimum', () => {
    useVisualizerStore.setState({ zoom: 0.25 });
    renderHook(() => useKeyboardShortcuts());

    act(() => fireKeydown('-'));

    expect(useVisualizerStore.getState().zoom).toBe(0.25);
  });

  it('fits to screen on Ctrl+0', () => {
    useVisualizerStore.setState({ zoom: 2.5, panX: 100, panY: 200 });
    renderHook(() => useKeyboardShortcuts());

    act(() => fireKeydown('0'));

    expect(useVisualizerStore.getState().zoom).toBe(1);
    expect(useVisualizerStore.getState().panX).toBe(0);
    expect(useVisualizerStore.getState().panY).toBe(0);
  });

  it('undoes on Ctrl+Z', () => {
    const colour = mockColours[0]!;
    useVisualizerStore.getState().addSurface({ id: 'wall-1', label: 'Wall', colour: null });
    useVisualizerStore.getState().applySurfaceColour('wall-1', colour);

    expect(useVisualizerStore.getState().undoStack).toHaveLength(1);

    renderHook(() => useKeyboardShortcuts());
    act(() => fireKeydown('z'));

    expect(useVisualizerStore.getState().undoStack).toHaveLength(0);
    expect(useVisualizerStore.getState().redoStack).toHaveLength(1);
  });

  it('redoes on Ctrl+Shift+Z', () => {
    const colour = mockColours[0]!;
    useVisualizerStore.getState().addSurface({ id: 'wall-1', label: 'Wall', colour: null });
    useVisualizerStore.getState().applySurfaceColour('wall-1', colour);
    useVisualizerStore.getState().undo();

    expect(useVisualizerStore.getState().redoStack).toHaveLength(1);

    renderHook(() => useKeyboardShortcuts());
    act(() => fireKeydown('z', { shiftKey: true }));

    expect(useVisualizerStore.getState().redoStack).toHaveLength(0);
  });

  it('redoes on Ctrl+Y', () => {
    const colour = mockColours[0]!;
    useVisualizerStore.getState().addSurface({ id: 'wall-1', label: 'Wall', colour: null });
    useVisualizerStore.getState().applySurfaceColour('wall-1', colour);
    useVisualizerStore.getState().undo();

    renderHook(() => useKeyboardShortcuts());
    act(() => fireKeydown('y'));

    expect(useVisualizerStore.getState().redoStack).toHaveLength(0);
  });

  it('ignores keys without Ctrl/Meta', () => {
    useVisualizerStore.setState({ zoom: 1 });
    renderHook(() => useKeyboardShortcuts());

    act(() => {
      const event = new KeyboardEvent('keydown', {
        key: '=',
        ctrlKey: false,
        bubbles: true,
      });
      window.dispatchEvent(event);
    });

    expect(useVisualizerStore.getState().zoom).toBe(1);
  });
});
