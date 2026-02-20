import type { Colour } from '@hempel/shared/types';

interface ColourDetailProps {
  colour: Colour;
  onApply?: (colour: Colour) => void;
}

export function ColourDetail({ colour, onApply }: ColourDetailProps) {
  return (
    <div className="flex gap-4 rounded-lg border border-gray-200 p-4">
      <div
        className="h-24 w-24 flex-shrink-0 rounded-lg border border-gray-100"
        style={{ backgroundColor: colour.hex }}
        aria-hidden="true"
      />
      <div className="flex flex-col gap-1">
        <h3 className="text-lg font-semibold">{colour.name}</h3>
        <p className="text-sm text-gray-500">{colour.sku}</p>
        <div className="flex flex-wrap gap-2 text-xs text-gray-400">
          <span>{colour.hex}</span>
          <span>
            RGB({colour.rgb.r}, {colour.rgb.g}, {colour.rgb.b})
          </span>
          <span className="capitalize">{colour.finish}</span>
          {colour.lrv !== undefined && <span>LRV {colour.lrv}</span>}
        </div>
        {colour.tags && colour.tags.length > 0 && (
          <div className="mt-1 flex flex-wrap gap-1">
            {colour.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
        {onApply && (
          <button
            type="button"
            className="mt-2 self-start rounded-md bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700"
            onClick={() => onApply(colour)}
          >
            Apply to surface
          </button>
        )}
      </div>
    </div>
  );
}
