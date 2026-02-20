import { useMemo } from 'react';
import type { Colour } from '@hempel/shared/types';
import { useColours } from '../../hooks/use-colours';
import { usePalettes } from '../../hooks/use-palettes';
import { useColourStore } from '../../stores/colour-store';
import { ColourSearch } from './colour-search';
import { ColourGrid } from './colour-grid';
import { ColourDetail } from './colour-detail';
import { PaletteList } from './palette-list';

interface ColourPanelProps {
  onApply?: (colour: Colour) => void;
}

export function ColourPanel({ onApply }: ColourPanelProps) {
  const {
    selectedColour,
    hoveredColour,
    recentColours,
    searchQuery,
    familyFilter,
    finishFilter,
    selectColour,
    setHoveredColour,
    setSearchQuery,
    setFamilyFilter,
    setFinishFilter,
    clearFilters,
  } = useColourStore();

  const hasFilters = searchQuery || familyFilter || finishFilter;

  const queryParams = useMemo(
    () => ({
      ...(familyFilter && { family: familyFilter }),
      ...(finishFilter && { finish: finishFilter }),
    }),
    [familyFilter, finishFilter],
  );

  const { data: colourData, isLoading: coloursLoading } = useColours(
    hasFilters ? queryParams : undefined,
  );
  const { data: palettes, isLoading: palettesLoading } = usePalettes();

  const filteredColours = useMemo(() => {
    if (!colourData?.colours) return [];
    if (!searchQuery) return colourData.colours;
    const q = searchQuery.toLowerCase();
    return colourData.colours.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.sku.toLowerCase().includes(q),
    );
  }, [colourData?.colours, searchQuery]);

  const displayColour = hoveredColour ?? selectedColour;

  return (
    <div className="flex h-full flex-col gap-4 overflow-y-auto p-4">
      <ColourSearch
        search={searchQuery}
        family={familyFilter}
        finish={finishFilter}
        onSearchChange={setSearchQuery}
        onFamilyChange={setFamilyFilter}
        onFinishChange={setFinishFilter}
        onClear={clearFilters}
        resultCount={filteredColours.length}
      />

      {displayColour && (
        <ColourDetail colour={displayColour} onApply={onApply} />
      )}

      {recentColours.length > 0 && !hasFilters && (
        <div>
          <h3 className="mb-2 text-xs font-medium uppercase tracking-wide text-gray-400">
            Recently used
          </h3>
          <ColourGrid
            colours={recentColours}
            selectedId={selectedColour?.id}
            onSelect={selectColour}
            onHover={setHoveredColour}
          />
        </div>
      )}

      {hasFilters ? (
        <div>
          <h3 className="mb-2 text-xs font-medium uppercase tracking-wide text-gray-400">
            Results
          </h3>
          {coloursLoading ? (
            <p className="py-4 text-center text-sm text-gray-400">Loading...</p>
          ) : (
            <ColourGrid
              colours={filteredColours}
              selectedId={selectedColour?.id}
              onSelect={selectColour}
              onHover={setHoveredColour}
            />
          )}
        </div>
      ) : (
        <div>
          <h3 className="mb-2 text-xs font-medium uppercase tracking-wide text-gray-400">
            Collections
          </h3>
          {palettesLoading ? (
            <p className="py-4 text-center text-sm text-gray-400">Loading...</p>
          ) : (
            <PaletteList
              collections={palettes ?? []}
              selectedColourId={selectedColour?.id}
              onSelectColour={selectColour}
              onHoverColour={setHoveredColour}
            />
          )}
        </div>
      )}
    </div>
  );
}
