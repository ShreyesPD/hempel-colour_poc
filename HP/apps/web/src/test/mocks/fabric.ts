/* eslint-disable @typescript-eslint/no-explicit-any */
import { vi } from 'vitest';

type MockFn = ReturnType<typeof vi.fn>;

function fn(): MockFn {
  return vi.fn();
}

export class Canvas {
  width = 800;
  height = 600;
  viewportTransform = [1, 0, 0, 1, 0, 0];

  setDimensions: MockFn = fn();
  add: MockFn = fn();
  remove: MockFn = fn();
  renderAll: MockFn = fn();
  dispose: MockFn = fn();
  getObjects: MockFn = fn().mockReturnValue([]);
  setViewportTransform: MockFn = fn();
  zoomToPoint: MockFn = fn();
  getZoom: MockFn = fn().mockReturnValue(1);
  setZoom: MockFn = fn();
  getWidth: MockFn = fn().mockReturnValue(800);
  getHeight: MockFn = fn().mockReturnValue(600);
  on: MockFn = fn();
  off: MockFn = fn();
  requestRenderAll: MockFn = fn();
  getVpCenter: MockFn = fn().mockReturnValue({ x: 400, y: 300 });

  constructor(
    _el: HTMLCanvasElement | string | null,
    _options?: Record<string, unknown>,
  ) {}
}

export class FabricImage {
  width = 1024;
  height = 768;
  scaleX = 1;
  scaleY = 1;

  scaleToWidth: MockFn = fn();
  scaleToHeight: MockFn = fn();
  set: MockFn = fn();
  getScaledWidth: MockFn = fn().mockReturnValue(1024);
  getScaledHeight: MockFn = fn().mockReturnValue(768);

  static fromURL: MockFn = fn().mockImplementation(async () => new FabricImage());
}

export class Point {
  x: number;
  y: number;
  constructor(x = 0, y = 0) {
    this.x = x;
    this.y = y;
  }
}
