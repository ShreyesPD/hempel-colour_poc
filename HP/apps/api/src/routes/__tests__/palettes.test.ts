import { describe, expect, it, afterAll, beforeAll } from 'vitest';
import { buildApp } from '../../app.js';
import type { FastifyInstance } from 'fastify';
import type { Collection, Colour } from '@hempel/shared/types';
import type { CollectionWithColours } from '../../services/palette-service.js';

// Mocks in the mapped frontend shape (as the real service now returns)
const mockCollection: Collection = {
  id: '1',
  name: 'Nordic Harmony 2026',
  description: 'Inspired by Scandinavian landscapes',
  season: 'Spring 2026',
  active: true,
  sortOrder: 1,
  colours: ['1'],
};

const mockColour: Colour = {
  id: '1',
  sku: 'HMP-2045',
  name: 'Arctic Breeze',
  collectionId: '1',
  hex: '#B8C9D4',
  rgb: { r: 184, g: 201, b: 212 },
  lab: { l: 80, a: -5, b: -8 },
  lrv: 55,
  finish: 'matte',
  tags: [],
  active: true,
  sortOrder: 1,
};

const mockCollectionWithColours: CollectionWithColours = {
  ...mockCollection,
  colours: [mockColour],
};

describe('Palette routes', () => {
  let app: FastifyInstance;

  beforeAll(async () => {
    app = await buildApp({ logger: false, skipServices: true });

    app.decorate('colourService', {
      list: async () => ({ items: [], total: 0 }),
      getById: async () => undefined,
      getBySku: async () => undefined,
    });
    app.decorate('paletteService', {
      list: async () => [mockCollection],
      getById: async (id: number) =>
        id === 1 ? mockCollectionWithColours : undefined,
    });
  });

  afterAll(async () => {
    await app.close();
  });

  describe('GET /api/v1/palettes', () => {
    it('returns active palettes', async () => {
      const response = await app.inject({
        method: 'GET',
        url: '/api/v1/palettes',
      });

      expect(response.statusCode).toBe(200);
      const body = response.json();
      expect(body.data).toHaveLength(1);
      expect(body.data[0].name).toBe('Nordic Harmony 2026');
    });
  });

  describe('GET /api/v1/palettes/:id', () => {
    it('returns palette with colours', async () => {
      const response = await app.inject({
        method: 'GET',
        url: '/api/v1/palettes/1',
      });

      expect(response.statusCode).toBe(200);
      const body = response.json();
      expect(body.data.name).toBe('Nordic Harmony 2026');
      expect(body.data.colours).toHaveLength(1);
    });

    it('returns 404 for unknown palette', async () => {
      const response = await app.inject({
        method: 'GET',
        url: '/api/v1/palettes/999',
      });

      expect(response.statusCode).toBe(404);
      const body = response.json();
      expect(body.errors[0].code).toBe('NOT_FOUND');
    });

    it('returns 400 for non-numeric ID', async () => {
      const response = await app.inject({
        method: 'GET',
        url: '/api/v1/palettes/abc',
      });

      expect(response.statusCode).toBe(400);
      const body = response.json();
      expect(body.errors[0].code).toBe('INVALID_ID');
    });
  });
});
