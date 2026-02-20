import { useEffect, useCallback, type RefObject } from 'react';
import { Point, type Canvas } from 'fabric';
import { useVisualizerStore } from '../stores/visualizer-store';

const ZOOM_STEP = 1.1;
const MIN_ZOOM = 0.25;
const MAX_ZOOM = 4;
const MIN_VISIBLE_FRACTION = 0.25;

export function useCanvasInteractions(
  fabricRef: RefObject<Canvas | null>,
) {
  const setZoom = useVisualizerStore((s) => s.setZoom);

  // Zoom to cursor on mouse wheel
  const handleWheel = useCallback(
    (e: WheelEvent) => {
      const canvas = fabricRef.current;
      if (!canvas) return;
      e.preventDefault();

      const currentZoom = canvas.getZoom();
      const direction = e.deltaY < 0 ? 1 : -1;
      let newZoom = direction > 0 ? currentZoom * ZOOM_STEP : currentZoom / ZOOM_STEP;
      newZoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, newZoom));

      const point = new Point(e.offsetX, e.offsetY);
      canvas.zoomToPoint(point, newZoom);
      canvas.requestRenderAll();
      setZoom(newZoom);
    },
    [fabricRef, setZoom],
  );

  // Pan with alt+click or middle mouse button
  useEffect(() => {
    const canvas = fabricRef.current;
    if (!canvas) return;

    let isPanning = false;
    let lastX = 0;
    let lastY = 0;

    function onMouseDown(e: MouseEvent) {
      // Alt+left click or middle button
      if ((e.altKey && e.button === 0) || e.button === 1) {
        isPanning = true;
        lastX = e.clientX;
        lastY = e.clientY;
        e.preventDefault();
      }
    }

    function onMouseMove(e: MouseEvent) {
      if (!isPanning || !canvas) return;

      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;

      const vpt = canvas.viewportTransform;
      if (!vpt) return;

      vpt[4] += dx;
      vpt[5] += dy;

      // Viewport clamping: keep at least MIN_VISIBLE_FRACTION of the image visible
      const canvasW = canvas.getWidth();
      const canvasH = canvas.getHeight();
      const zoom = canvas.getZoom();
      const minVisibleW = canvasW * MIN_VISIBLE_FRACTION;
      const minVisibleH = canvasH * MIN_VISIBLE_FRACTION;

      vpt[4] = Math.max(-(canvasW * zoom - minVisibleW), Math.min(canvasW - minVisibleW, vpt[4]));
      vpt[5] = Math.max(-(canvasH * zoom - minVisibleH), Math.min(canvasH - minVisibleH, vpt[5]));

      canvas.setViewportTransform(vpt);
      canvas.requestRenderAll();
    }

    function onMouseUp() {
      isPanning = false;
    }

    // We attach to the canvas element's upper-canvas (Fabric creates it)
    const el = (canvas as unknown as { upperCanvasEl?: HTMLCanvasElement }).upperCanvasEl
      ?? (canvas as unknown as { lowerCanvasEl?: HTMLCanvasElement }).lowerCanvasEl
      ?? document.querySelector('canvas');

    if (!el) return;

    el.addEventListener('wheel', handleWheel, { passive: false });
    el.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    return () => {
      el.removeEventListener('wheel', handleWheel);
      el.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, [fabricRef, handleWheel]);
}
