import { describe, expect, it, vi, beforeEach } from 'vitest';
import { render, act } from '@testing-library/react';
import { createElement, useRef } from 'react';
import { Canvas } from 'fabric';
import { useFabricCanvas } from '../use-fabric-canvas';

// Mock ResizeObserver
const mockObserve = vi.fn();
const mockDisconnect = vi.fn();
let lastROCallback: ResizeObserverCallback | null = null;

class MockResizeObserver {
  callback: ResizeObserverCallback;
  constructor(callback: ResizeObserverCallback) {
    this.callback = callback;
    lastROCallback = callback;
  }
  observe = mockObserve;
  unobserve = vi.fn();
  disconnect = mockDisconnect;
}

vi.stubGlobal('ResizeObserver', MockResizeObserver);

// Capture the hook result from inside the component
let hookResult: ReturnType<typeof useFabricCanvas> | null = null;

function TestComponent() {
  const containerRef = useRef<HTMLDivElement>(null);
  const result = useFabricCanvas(containerRef);
  hookResult = result;

  return createElement(
    'div',
    { ref: containerRef, 'data-testid': 'container', style: { width: 800, height: 600 } },
    createElement('canvas', { ref: result.canvasRef }),
  );
}

describe('useFabricCanvas', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    hookResult = null;
    lastROCallback = null;
  });

  it('creates a fabric Canvas on mount', () => {
    render(createElement(TestComponent));

    expect(hookResult!.fabricRef.current).toBeInstanceOf(Canvas);
  });

  it('disposes canvas on unmount', () => {
    const { unmount } = render(createElement(TestComponent));
    const canvas = hookResult!.fabricRef.current!;
    const disposeSpy = canvas.dispose;

    unmount();

    expect(disposeSpy).toHaveBeenCalled();
  });

  it('sets fabricRef to null on unmount', () => {
    const { unmount } = render(createElement(TestComponent));
    const ref = hookResult!.fabricRef;

    expect(ref.current).not.toBeNull();
    unmount();
    expect(ref.current).toBeNull();
  });

  it('observes container for resize', () => {
    render(createElement(TestComponent));

    expect(mockObserve).toHaveBeenCalled();
  });

  it('disconnects ResizeObserver on unmount', () => {
    const { unmount } = render(createElement(TestComponent));

    unmount();

    expect(mockDisconnect).toHaveBeenCalled();
  });

  it('sets initial canvas dimensions from container rect', () => {
    render(createElement(TestComponent));
    const canvas = hookResult!.fabricRef.current!;

    // setDimensions is called at least once (initial sizing)
    expect(canvas.setDimensions).toHaveBeenCalled();
  });

  it('returns canvasRef and fabricRef', () => {
    render(createElement(TestComponent));

    expect(hookResult!.canvasRef).toBeDefined();
    expect(hookResult!.fabricRef).toBeDefined();
    expect(hookResult!.canvasRef.current).toBeInstanceOf(HTMLCanvasElement);
  });
});
