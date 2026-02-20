import { describe, expect, it, afterAll, beforeAll } from 'vitest';
import { buildApp } from '../../app.js';
import type { FastifyInstance } from 'fastify';
import type { Colour } from '@hempel/shared/types';

// Mock already in the mapped frontend shape (as the real service now returns)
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
  tags: ['blue', 'cool'],
  active: true,
  sortOrder: 1,
};

describe('Colour routes', () => {
  let app: FastifyInstance;

  beforeAll(async () => {
    app = await buildApp({ logger: false, skipServices: true });

    // Mock services with mapped frontend shapes
    app.decorate('colourService', {
      list: async () => ({ items: [mockColour], total: 1 }),
      getById: async (id: number) => (id === 1 ? mockColour : undefined),
      getBySku: async (sku: string) =>
        sku === 'HMP-2045' ? mockColour : undefined,
    });
    app.decorate('paletteService', {
      list: async () => [],
      getById: async () => undefined,
    });
  });

  afterAll(async () => {
    await app.close();
  });

  describe('GET /api/v1/colours', () => {
    it('returns paginated colour list', async () => {
      const response = await app.inject({
        method: 'GET',
        url: '/api/v1/colours',
      });

      expect(response.statusCode).toBe(200);
      const body = response.json();
      expect(body.data).toHaveLength(1);
      expect(body.data[0].sku).toBe('HMP-2045');
      expect(body.meta.pagination.page).toBe(1);
      expect(body.meta.pagination.limit).toBe(50);
      expect(body.meta.pagination.total).toBe(1);
    });

    it('accepts query parameters', async () => {
      const response = await app.inject({
        method: 'GET',
        url: '/api/v1/colours?page=1&limit=10&finish=matte',
      });

      expect(response.statusCode).toBe(200);
      const body = response.json();
      expect(body.meta.pagination.limit).toBe(10);
    });
  });

  describe('GET /api/v1/colours/:id', () => {
    it('returns a colour by SKU', async () => {
      const response = await app.inject({
        method: 'GET',
        url: '/api/v1/colours/HMP-2045',
      });

      expect(response.statusCode).toBe(200);
      const body = response.json();
      expect(body.data.name).toBe('Arctic Breeze');
    });

    it('returns 404 for unknown SKU', async () => {
      const response = await app.inject({
        method: 'GET',
        url: '/api/v1/colours/UNKNOWN',
      });

      expect(response.statusCode).toBe(404);
      const body = response.json();
      expect(body.errors[0].code).toBe('NOT_FOUND');
    });
  });
});
