import { useEffect, useRef, useCallback } from 'react';
import { FabricImage, Rect } from 'fabric';
import { useVisualizerStore } from '../../stores/visualizer-store';
import { useFabricCanvas } from '../../hooks/use-fabric-canvas';
import { useCanvasInteractions } from '../../hooks/use-canvas-interactions';
import { useKeyboardShortcuts } from '../../hooks/use-keyboard-shortcuts';

const OVERLAY_OPACITY = 0.38;

export function CanvasArea() {
  const { imageUrl, zoom, showBeforeAfter, surfaces } = useVisualizerStore();
  const containerRef = useRef<HTMLDivElement>(null);
  const { canvasRef, fabricRef } = useFabricCanvas(containerRef);
  const imageObjRef = useRef<FabricImage | null>(null);
  // Map from surfaceId → Fabric Rect so we can remove them on update
  const overlayMapRef = useRef<Map<string, Rect>>(new Map());

  useCanvasInteractions(fabricRef);
  useKeyboardShortcuts();

  // ── Overlay rendering ────────────────────────────────────────────────────
  // Redraws all colour overlay rects to match current surfaces state.
  const renderOverlays = useCallback(() => {
    const canvas = fabricRef.current;
    const img = imageObjRef.current;
    if (!canvas || !img) return;

    const overlayMap = overlayMapRef.current;

    // Remove stale overlays
    for (const rect of overlayMap.values()) canvas.remove(rect);
    overlayMap.clear();

    // Rebuild for every surface that has a colour applied
    const { surfaces: currentSurfaces } = useVisualizerStore.getState();
    for (const surface of currentSurfaces) {
      if (!surface.colour) continue;

      const rect = new Rect({
        left: img.left ?? 0,
        top: img.top ?? 0,
        width: (img.width ?? 0) * (img.scaleX ?? 1),
        height: (img.height ?? 0) * (img.scaleY ?? 1),
        fill: surface.colour.hex,
        opacity: OVERLAY_OPACITY,
        selectable: false,
        evented: false,
      });

      canvas.add(rect);
      overlayMap.set(surface.id, rect);
    }

    canvas.renderAll();
  }, [fabricRef]);

  // Re-render overlays whenever surfaces change (colour applied / removed / undo)
  useEffect(() => {
    renderOverlays();
  }, [surfaces, renderOverlays]);

  // ── Image loading ────────────────────────────────────────────────────────
  useEffect(() => {
    const canvas = fabricRef.current;
    if (!canvas || !imageUrl) return;

    let cancelled = false;

    async function loadImage() {
      // Clear previous overlays
      const overlayMap = overlayMapRef.current;
      for (const rect of overlayMap.values()) canvas!.remove(rect);
      overlayMap.clear();

      // Remove previous image object
      if (imageObjRef.current && canvas) {
        canvas.remove(imageObjRef.current);
        imageObjRef.current = null;
      }

      const img = await FabricImage.fromURL(imageUrl!);
      if (cancelled || !canvas) return;

      // Scale image to fit canvas with 5% padding
      const canvasW = canvas.getWidth();
      const canvasH = canvas.getHeight();
      const imgW = img.width ?? 1;
      const imgH = img.height ?? 1;
      const scale = Math.min(canvasW / imgW, canvasH / imgH) * 0.95;

      img.set({
        scaleX: scale,
        scaleY: scale,
        left: (canvasW - imgW * scale) / 2,
        top: (canvasH - imgH * scale) / 2,
        selectable: false,
        evented: false,
      });

      canvas.add(img);
      imageObjRef.current = img;

      // Render any overlays that survived from a store reset / undo
      renderOverlays();
    }

    loadImage();

    return () => {
      cancelled = true;
    };
  }, [imageUrl, fabricRef, renderOverlays]);

  // ── Click-to-add-surface ─────────────────────────────────────────────────
  // Every plain left-click on the canvas creates a new named surface and
  // makes it active so the user can immediately apply a colour to it.
  // Alt+click and middle-click are reserved for panning (handled in
  // useCanvasInteractions) and are ignored here.
  useEffect(() => {
    const canvas = fabricRef.current;
    if (!canvas || !imageUrl) return;

    function handleMouseDown(e: { e: MouseEvent }) {
      // Ignore panning gestures
      if (e.e.altKey || e.e.button === 1) return;

      const { addSurface, surfaces: current } = useVisualizerStore.getState();
      addSurface({
        id: `surface-${Date.now()}`,
        label: `Surface ${current.length + 1}`,
        colour: null,
      });
    }

    // Fabric's typed event bus uses string keys; cast to any to satisfy the
    // overloaded Canvas.on() signature without importing internal types.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    canvas.on('mouse:down', handleMouseDown as any);
    return () => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      canvas.off('mouse:down', handleMouseDown as any);
    };
  }, [fabricRef, imageUrl]);

  // ── Zoom sync ────────────────────────────────────────────────────────────
  useEffect(() => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    canvas.setZoom(zoom);
    canvas.renderAll();
  }, [zoom, fabricRef]);

  if (!imageUrl) return null;

  return (
    <div
      ref={containerRef}
      className="relative flex-1 overflow-hidden rounded-lg bg-gray-100"
      data-testid="canvas-container"
    >
      <canvas ref={canvasRef} />
      {showBeforeAfter && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="rounded bg-black/50 px-3 py-1 text-sm text-white">
            Before / After
          </div>
        </div>
      )}
    </div>
  );
}
