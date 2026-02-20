import { describe, expect, it, beforeEach } from 'vitest';
import { useColourStore } from './colour-store';
import { mockColours } from '../test/fixtures';

describe('useColourStore', () => {
  beforeEach(() => {
    useColourStore.setState({
      selectedColour: null,
      hoveredColour: null,
      recentColours: [],
      searchQuery: '',
      familyFilter: '',
      finishFilter: '',
    });
  });

  it('selects a colour and adds to recent', () => {
    const colour = mockColours[0]!;
    useColourStore.getState().selectColour(colour);

    expect(useColourStore.getState().selectedColour).toEqual(colour);
    expect(useColourStore.getState().recentColours).toHaveLength(1);
    expect(useColourStore.getState().recentColours[0]?.id).toBe(colour.id);
  });

  it('prevents duplicates in recent colours', () => {
    const colour = mockColours[0]!;
    useColourStore.getState().selectColour(colour);
    useColourStore.getState().selectColour(colour);

    expect(useColourStore.getState().recentColours).toHaveLength(1);
  });

  it('limits recent colours to 15', () => {
    for (let i = 0; i < 20; i++) {
      useColourStore.getState().selectColour({
        ...mockColours[0]!,
        id: `colour-${i}`,
        sku: `SKU-${i}`,
      });
    }
    expect(useColourStore.getState().recentColours).toHaveLength(15);
  });

  it('sets and clears filters', () => {
    useColourStore.getState().setSearchQuery('arctic');
    useColourStore.getState().setFamilyFilter('Blues');
    useColourStore.getState().setFinishFilter('matte');

    expect(useColourStore.getState().searchQuery).toBe('arctic');
    expect(useColourStore.getState().familyFilter).toBe('Blues');
    expect(useColourStore.getState().finishFilter).toBe('matte');

    useColourStore.getState().clearFilters();
    expect(useColourStore.getState().searchQuery).toBe('');
    expect(useColourStore.getState().familyFilter).toBe('');
    expect(useColourStore.getState().finishFilter).toBe('');
  });

  it('clears recent colours', () => {
    useColourStore.getState().selectColour(mockColours[0]!);
    useColourStore.getState().clearRecent();
    expect(useColourStore.getState().recentColours).toHaveLength(0);
  });

  it('sets hovered colour', () => {
    const colour = mockColours[1]!;
    useColourStore.getState().setHoveredColour(colour);
    expect(useColourStore.getState().hoveredColour).toEqual(colour);

    useColourStore.getState().setHoveredColour(null);
    expect(useColourStore.getState().hoveredColour).toBeNull();
  });
});
