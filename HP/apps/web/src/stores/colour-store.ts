import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Colour } from '@hempel/shared/types';

const MAX_RECENT = 15;

interface ColourState {
  selectedColour: Colour | null;
  hoveredColour: Colour | null;
  recentColours: Colour[];
  searchQuery: string;
  familyFilter: string;
  finishFilter: string;

  selectColour: (colour: Colour) => void;
  setHoveredColour: (colour: Colour | null) => void;
  setSearchQuery: (query: string) => void;
  setFamilyFilter: (family: string) => void;
  setFinishFilter: (finish: string) => void;
  clearFilters: () => void;
  clearRecent: () => void;
}

export const useColourStore = create<ColourState>()(
  persist(
    (set) => ({
      selectedColour: null,
      hoveredColour: null,
      recentColours: [],
      searchQuery: '',
      familyFilter: '',
      finishFilter: '',

      selectColour: (colour) =>
        set((state) => ({
          selectedColour: colour,
          recentColours: [
            colour,
            ...state.recentColours.filter((c) => c.id !== colour.id),
          ].slice(0, MAX_RECENT),
        })),

      setHoveredColour: (colour) => set({ hoveredColour: colour }),
      setSearchQuery: (query) => set({ searchQuery: query }),
      setFamilyFilter: (family) => set({ familyFilter: family }),
      setFinishFilter: (finish) => set({ finishFilter: finish }),
      clearFilters: () =>
        set({ searchQuery: '', familyFilter: '', finishFilter: '' }),
      clearRecent: () => set({ recentColours: [] }),
    }),
    {
      name: 'hempel-colour-store',
      partialize: (state) => ({ recentColours: state.recentColours }),
    },
  ),
);
