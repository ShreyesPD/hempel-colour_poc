import { useEffect, useRef, type RefObject } from 'react';
import { Canvas } from 'fabric';

export function useFabricCanvas(containerRef: RefObject<HTMLDivElement | null>) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fabricRef = useRef<Canvas | null>(null);

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    const canvas = new Canvas(canvasRef.current, {
      selection: false,
      renderOnAddRemove: true,
    });
    fabricRef.current = canvas;

    const container = containerRef.current;

    const ro = new ResizeObserver(([entry]) => {
      if (!entry) return;
      const { width, height } = entry.contentRect;
      canvas.setDimensions({ width, height });
    });
    ro.observe(container);

    // Set initial size
    const rect = container.getBoundingClientRect();
    canvas.setDimensions({ width: rect.width, height: rect.height });

    return () => {
      ro.disconnect();
      canvas.dispose();
      fabricRef.current = null;
    };
  }, [containerRef]);

  return { canvasRef, fabricRef };
}
