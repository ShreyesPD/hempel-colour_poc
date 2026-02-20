/**
 * Maps raw DB rows to the shared API types the frontend expects.
 * Handles: id number→string, flat rgb/lab→nested, tags JSON string→array,
 * paletteId→collectionId, null→undefined.
 */
import type { Colour, Collection, PaintFinish } from '@hempel/shared/types';
import type { Palette, Colour as DbColour } from './schema.js';

export function toColour(row: DbColour): Colour {
  return {
    id: String(row.id),
    sku: row.sku,
    name: row.name,
    collectionId: String(row.paletteId),
    hex: row.hex,
    rgb: { r: row.rgbR, g: row.rgbG, b: row.rgbB },
    lab: { l: row.labL, a: row.labA, b: row.labB },
    lrv: row.lrv ?? undefined,
    finish: row.finish as PaintFinish,
    tags: row.tags ? (JSON.parse(row.tags) as string[]) : [],
    active: row.active,
    sortOrder: row.sortOrder,
  };
}

export function toCollection(palette: Palette, colourIds: string[]): Collection {
  return {
    id: String(palette.id),
    name: palette.name,
    description: palette.description ?? undefined,
    season: palette.season ?? undefined,
    launchDate: palette.launchDate?.toISOString() ?? undefined,
    active: palette.active,
    sortOrder: palette.sortOrder,
    colours: colourIds,
  };
}
