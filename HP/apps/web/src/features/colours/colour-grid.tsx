import type { Colour } from '@hempel/shared/types';
import { ColourSwatch } from './colour-swatch';

interface ColourGridProps {
  colours: Colour[];
  selectedId?: string;
  onSelect?: (colour: Colour) => void;
  onHover?: (colour: Colour | null) => void;
}

export function ColourGrid({
  colours,
  selectedId,
  onSelect,
  onHover,
}: ColourGridProps) {
  if (colours.length === 0) {
    return (
      <p className="py-8 text-center text-sm text-gray-400">
        No colours found.
      </p>
    );
  }

  return (
    <div
      className="grid grid-cols-6 gap-2 sm:grid-cols-8 lg:grid-cols-10"
      role="listbox"
      aria-label="Colour swatches"
    >
      {colours.map((colour) => (
        <div key={colour.id} role="option" aria-selected={colour.id === selectedId}>
          <ColourSwatch
            colour={colour}
            selected={colour.id === selectedId}
            onClick={onSelect}
            onHover={onHover}
          />
        </div>
      ))}
    </div>
  );
}
