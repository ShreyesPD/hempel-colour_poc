import { useVisualizerStore } from '../../stores/visualizer-store';

export function Toolbar() {
  const { zoom, showBeforeAfter, undoStack, redoStack, setZoom, fitToScreen, toggleBeforeAfter, undo, redo, reset } =
    useVisualizerStore();

  return (
    <div className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 shadow-sm">
      <button
        type="button"
        onClick={() => setZoom(zoom - 0.25)}
        disabled={zoom <= 0.25}
        className="rounded px-2 py-1 text-sm text-gray-600 hover:bg-gray-100 disabled:opacity-30"
        aria-label="Zoom out"
      >
        -
      </button>
      <span className="min-w-[3rem] text-center text-xs text-gray-500">
        {Math.round(zoom * 100)}%
      </span>
      <button
        type="button"
        onClick={() => setZoom(zoom + 0.25)}
        disabled={zoom >= 4}
        className="rounded px-2 py-1 text-sm text-gray-600 hover:bg-gray-100 disabled:opacity-30"
        aria-label="Zoom in"
      >
        +
      </button>
      <button
        type="button"
        onClick={fitToScreen}
        className="rounded px-2 py-1 text-sm text-gray-600 hover:bg-gray-100"
        aria-label="Fit to screen"
        title="Fit to screen (Ctrl+0)"
      >
        Fit
      </button>

      <div className="mx-1 h-4 w-px bg-gray-200" />

      <button
        type="button"
        onClick={undo}
        disabled={undoStack.length === 0}
        className="rounded px-2 py-1 text-sm text-gray-600 hover:bg-gray-100 disabled:opacity-30"
        aria-label="Undo"
        title="Undo (Ctrl+Z)"
      >
        Undo
      </button>
      <button
        type="button"
        onClick={redo}
        disabled={redoStack.length === 0}
        className="rounded px-2 py-1 text-sm text-gray-600 hover:bg-gray-100 disabled:opacity-30"
        aria-label="Redo"
        title="Redo (Ctrl+Shift+Z)"
      >
        Redo
      </button>

      <div className="mx-1 h-4 w-px bg-gray-200" />

      <button
        type="button"
        onClick={toggleBeforeAfter}
        className={`rounded px-2 py-1 text-sm ${
          showBeforeAfter
            ? 'bg-blue-100 text-blue-700'
            : 'text-gray-600 hover:bg-gray-100'
        }`}
        aria-label="Toggle before and after view"
        aria-pressed={showBeforeAfter}
      >
        Before/After
      </button>

      <div className="flex-1" />

      <button
        type="button"
        onClick={reset}
        className="rounded px-2 py-1 text-sm text-red-500 hover:bg-red-50"
        aria-label="Reset visualizer"
      >
        Reset
      </button>
    </div>
  );
}
