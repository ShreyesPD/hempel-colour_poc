import { eq } from 'drizzle-orm';
import type { Colour, Collection } from '@hempel/shared/types';
import { palettes, colours } from '../db/index.js';
import { toColour, toCollection } from '../db/mappers.js';
import type { Db } from '../db/index.js';

export interface CollectionWithColours extends Omit<Collection, 'colours'> {
  colours: Colour[];
}

export function createPaletteService(db: Db) {
  return {
    /**
     * Returns all active palettes as Collection[], each with a `colours`
     * array of colour-ID strings so the palette list can show the count
     * and the frontend Collection type is satisfied.
     */
    async list(): Promise<Collection[]> {
      const [paletteRows, colourRows] = await Promise.all([
        db
          .select()
          .from(palettes)
          .where(eq(palettes.active, true))
          .orderBy(palettes.sortOrder, palettes.name),
        db
          .select({ id: colours.id, paletteId: colours.paletteId })
          .from(colours)
          .where(eq(colours.active, true)),
      ]);

      // Group colour IDs by paletteId
      const colourIdsByPalette = new Map<number, string[]>();
      for (const c of colourRows) {
        const list = colourIdsByPalette.get(c.paletteId) ?? [];
        list.push(String(c.id));
        colourIdsByPalette.set(c.paletteId, list);
      }

      return paletteRows.map((p) =>
        toCollection(p, colourIdsByPalette.get(p.id) ?? []),
      );
    },

    /**
     * Returns a single palette with fully mapped Colour objects so the
     * frontend can render swatches when a palette is expanded.
     */
    async getById(id: number): Promise<CollectionWithColours | undefined> {
      const [paletteResult, colourRows] = await Promise.all([
        db.select().from(palettes).where(eq(palettes.id, id)).limit(1),
        db
          .select()
          .from(colours)
          .where(eq(colours.paletteId, id))
          .orderBy(colours.sortOrder, colours.name),
      ]);

      const palette = paletteResult[0];
      if (!palette) return undefined;

      const mappedColours = colourRows.map(toColour);

      return {
        ...toCollection(
          palette,
          mappedColours.map((c) => c.id),
        ),
        colours: mappedColours,
      };
    },
  };
}

export type PaletteService = ReturnType<typeof createPaletteService>;
