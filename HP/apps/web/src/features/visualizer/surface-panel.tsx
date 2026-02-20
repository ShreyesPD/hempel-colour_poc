import { useVisualizerStore } from '../../stores/visualizer-store';

export function SurfacePanel() {
  const { surfaces, activeSurfaceId, setActiveSurface, removeSurface } =
    useVisualizerStore();

  if (surfaces.length === 0) {
    return (
      <div className="rounded-lg border border-gray-200 p-4">
        <p className="text-sm text-gray-400">
          Click anywhere on the image to add a surface, then pick a colour and
          click <strong>Apply to surface</strong>.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-gray-200">
      <h3 className="border-b border-gray-100 px-3 py-2 text-xs font-medium uppercase tracking-wide text-gray-400">
        Surfaces ({surfaces.length})
      </h3>
      <ul className="divide-y divide-gray-100">
        {surfaces.map((surface) => (
          <li
            key={surface.id}
            className={`flex items-center gap-3 px-3 py-2 text-sm ${
              surface.id === activeSurfaceId
                ? 'bg-blue-50'
                : 'hover:bg-gray-50'
            }`}
          >
            <button
              type="button"
              className="flex flex-1 items-center gap-2 text-left"
              onClick={() => setActiveSurface(surface.id)}
            >
              {surface.colour ? (
                <span
                  className="h-5 w-5 rounded border border-gray-200"
                  style={{ backgroundColor: surface.colour.hex }}
                  aria-hidden="true"
                />
              ) : (
                <span className="h-5 w-5 rounded border-2 border-dashed border-gray-300" />
              )}
              <span className="font-medium">{surface.label}</span>
              {surface.colour && (
                <span className="text-xs text-gray-400">
                  {surface.colour.name}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => removeSurface(surface.id)}
              className="text-xs text-gray-400 hover:text-red-500"
              aria-label={`Remove ${surface.label}`}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
