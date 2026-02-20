import { eq, and, sql } from 'drizzle-orm';
import type { Colour } from '@hempel/shared/types';
import { colours } from '../db/index.js';
import { toColour } from '../db/mappers.js';
import type { Db } from '../db/index.js';

export interface ColourFilters {
  family?: string;
  collection?: string;
  finish?: string;
  active?: boolean;
  page: number;
  limit: number;
}

export interface ColourListResult {
  items: Colour[];
  total: number;
}

export function createColourService(db: Db) {
  return {
    async list(filters: ColourFilters): Promise<ColourListResult> {
      const conditions = [];

      if (filters.active !== undefined) {
        conditions.push(eq(colours.active, filters.active));
      }

      if (filters.finish) {
        conditions.push(eq(colours.finish, filters.finish));
      }

      if (filters.family) {
        conditions.push(
          sql`${colours.tags}::text ILIKE ${'%' + filters.family + '%'}`,
        );
      }

      if (filters.collection) {
        conditions.push(
          eq(
            colours.paletteId,
            sql`(SELECT id FROM palettes WHERE name ILIKE ${'%' + filters.collection + '%'} LIMIT 1)`,
          ),
        );
      }

      const where = conditions.length > 0 ? and(...conditions) : undefined;
      const offset = (filters.page - 1) * filters.limit;

      const [rows, countResult] = await Promise.all([
        db
          .select()
          .from(colours)
          .where(where)
          .orderBy(colours.sortOrder, colours.name)
          .limit(filters.limit)
          .offset(offset),
        db
          .select({ count: sql<number>`count(*)::int` })
          .from(colours)
          .where(where),
      ]);

      return {
        items: rows.map(toColour),
        total: countResult[0]?.count ?? 0,
      };
    },

    async getById(id: number): Promise<Colour | undefined> {
      const result = await db
        .select()
        .from(colours)
        .where(eq(colours.id, id))
        .limit(1);
      return result[0] ? toColour(result[0]) : undefined;
    },

    async getBySku(sku: string): Promise<Colour | undefined> {
      const result = await db
        .select()
        .from(colours)
        .where(eq(colours.sku, sku))
        .limit(1);
      return result[0] ? toColour(result[0]) : undefined;
    },
  };
}

export type ColourService = ReturnType<typeof createColourService>;
