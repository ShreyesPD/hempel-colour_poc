import { useEffect } from 'react';
import { useVisualizerStore } from '../stores/visualizer-store';

const ZOOM_KEYBOARD_STEP = 0.25;

export function useKeyboardShortcuts() {
  const setZoom = useVisualizerStore((s) => s.setZoom);
  const zoom = useVisualizerStore((s) => s.zoom);
  const fitToScreen = useVisualizerStore((s) => s.fitToScreen);
  const undo = useVisualizerStore((s) => s.undo);
  const redo = useVisualizerStore((s) => s.redo);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      const ctrl = e.ctrlKey || e.metaKey;
      if (!ctrl) return;

      switch (e.key) {
        case '=':
        case '+': {
          e.preventDefault();
          setZoom(zoom + ZOOM_KEYBOARD_STEP);
          break;
        }
        case '-': {
          e.preventDefault();
          setZoom(zoom - ZOOM_KEYBOARD_STEP);
          break;
        }
        case '0': {
          e.preventDefault();
          fitToScreen();
          break;
        }
        case 'z': {
          e.preventDefault();
          if (e.shiftKey) {
            redo();
          } else {
            undo();
          }
          break;
        }
        case 'y': {
          e.preventDefault();
          redo();
          break;
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [zoom, setZoom, fitToScreen, undo, redo]);
}
