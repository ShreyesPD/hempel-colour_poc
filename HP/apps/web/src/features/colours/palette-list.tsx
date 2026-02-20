import { useState } from 'react';
import type { Collection } from '@hempel/shared/types';
import { usePalette } from '../../hooks/use-palettes';
import { ColourGrid } from './colour-grid';
import type { Colour } from '@hempel/shared/types';

interface PaletteListItemProps {
  collection: Collection;
  selectedColourId?: string;
  onSelectColour?: (colour: Colour) => void;
  onHoverColour?: (colour: Colour | null) => void;
}

function PaletteListItem({
  collection,
  selectedColourId,
  onSelectColour,
  onHoverColour,
}: PaletteListItemProps) {
  const [expanded, setExpanded] = useState(false);
  const { data: detail } = usePalette(expanded ? collection.id : '');

  return (
    <div className="border-b border-gray-100 last:border-b-0">
      <button
        type="button"
        className="flex w-full items-center justify-between px-3 py-2.5 text-left text-sm font-medium hover:bg-gray-50"
        onClick={() => setExpanded(!expanded)}
        aria-expanded={expanded}
      >
        <span>{collection.name}</span>
        <span className="text-xs text-gray-400">
          {collection.colours?.length ?? 0} colours
        </span>
      </button>
      {expanded && detail?.colours && (
        <div className="px-3 pb-3">
          <ColourGrid
            colours={detail.colours}
            selectedId={selectedColourId}
            onSelect={onSelectColour}
            onHover={onHoverColour}
          />
        </div>
      )}
    </div>
  );
}

interface PaletteListProps {
  collections: Collection[];
  selectedColourId?: string;
  onSelectColour?: (colour: Colour) => void;
  onHoverColour?: (colour: Colour | null) => void;
}

export function PaletteList({
  collections,
  selectedColourId,
  onSelectColour,
  onHoverColour,
}: PaletteListProps) {
  if (collections.length === 0) {
    return (
      <p className="py-8 text-center text-sm text-gray-400">
        No palettes available.
      </p>
    );
  }

  return (
    <div className="divide-y divide-gray-100 rounded-lg border border-gray-200">
      {collections.map((collection) => (
        <PaletteListItem
          key={collection.id}
          collection={collection}
          selectedColourId={selectedColourId}
          onSelectColour={onSelectColour}
          onHoverColour={onHoverColour}
        />
      ))}
    </div>
  );
}
