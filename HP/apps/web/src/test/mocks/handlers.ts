import { http, HttpResponse } from 'msw';
import type { Colour, Collection } from '@hempel/shared/types';

export const mockColours: Colour[] = [
  {
    id: 'HMP-2045',
    sku: 'HMP-2045',
    name: 'Arctic Breeze',
    collectionId: 'col-1',
    hex: '#B8C9D4',
    rgb: { r: 184, g: 201, b: 212 },
    lab: { l: 80, a: -5, b: -8 },
    lrv: 55,
    finish: 'matte',
    active: true,
    sortOrder: 1,
    tags: ['blue', 'cool', 'light'],
  },
  {
    id: 'HMP-3012',
    sku: 'HMP-3012',
    name: 'Forest Glen',
    collectionId: 'col-1',
    hex: '#4A7C59',
    rgb: { r: 74, g: 124, b: 89 },
    lab: { l: 47, a: -25, b: 15 },
    lrv: 15,
    finish: 'satin',
    active: true,
    sortOrder: 2,
    tags: ['green', 'natural'],
  },
  {
    id: 'HMP-1001',
    sku: 'HMP-1001',
    name: 'Cloud White',
    collectionId: 'col-2',
    hex: '#F5F3EF',
    rgb: { r: 245, g: 243, b: 239 },
    lab: { l: 96, a: 0, b: 2 },
    lrv: 88,
    finish: 'matte',
    active: true,
    sortOrder: 1,
    tags: ['white', 'neutral'],
  },
  {
    id: 'HMP-4055',
    sku: 'HMP-4055',
    name: 'Crimson Ember',
    collectionId: 'col-2',
    hex: '#8B2E2E',
    rgb: { r: 139, g: 46, b: 46 },
    lab: { l: 30, a: 35, b: 20 },
    lrv: 8,
    finish: 'gloss',
    active: true,
    sortOrder: 3,
    tags: ['red', 'warm', 'bold'],
  },
];

export const mockCollections: Collection[] = [
  {
    id: 'col-1',
    name: 'Nordic Harmony 2026',
    description: 'Inspired by Scandinavian landscapes',
    season: 'Spring 2026',
    active: true,
    sortOrder: 1,
    colours: ['HMP-2045', 'HMP-3012'],
  },
  {
    id: 'col-2',
    name: 'Classic Range',
    description: 'Timeless colours for every space',
    active: true,
    sortOrder: 2,
    colours: ['HMP-1001', 'HMP-4055'],
  },
];

export const handlers = [
  http.get('*/health', () => {
    return HttpResponse.json({
      status: 'ok',
      version: '0.1.0',
      timestamp: new Date().toISOString(),
    });
  }),

  http.get('*/palettes', () => {
    return HttpResponse.json({
      data: mockCollections,
      meta: { timestamp: new Date().toISOString() },
    });
  }),

  http.get('*/palettes/:id', ({ params }) => {
    const collection = mockCollections.find((c) => c.id === params.id);
    if (!collection) {
      return HttpResponse.json(
        {
          data: null,
          meta: { timestamp: new Date().toISOString() },
          errors: [{ code: 'NOT_FOUND', message: 'Palette not found' }],
        },
        { status: 404 },
      );
    }
    const colours = mockColours.filter(
      (c) => c.collectionId === collection.id,
    );
    return HttpResponse.json({
      data: { ...collection, colours },
      meta: { timestamp: new Date().toISOString() },
    });
  }),

  http.get('*/colours', ({ request }) => {
    const url = new URL(request.url);
    let filtered = [...mockColours];

    const finish = url.searchParams.get('finish');
    if (finish) filtered = filtered.filter((c) => c.finish === finish);

    const family = url.searchParams.get('family');
    if (family)
      filtered = filtered.filter((c) =>
        c.tags?.some((t) => t.toLowerCase() === family.toLowerCase()),
      );

    const page = Number(url.searchParams.get('page') ?? 1);
    const limit = Number(url.searchParams.get('limit') ?? 50);

    return HttpResponse.json({
      data: filtered.slice((page - 1) * limit, page * limit),
      meta: {
        pagination: { page, limit, total: filtered.length },
        timestamp: new Date().toISOString(),
      },
    });
  }),

  http.get('*/colours/:id', ({ params }) => {
    const colour = mockColours.find((c) => c.sku === params.id);
    if (!colour) {
      return HttpResponse.json(
        {
          data: null,
          meta: { timestamp: new Date().toISOString() },
          errors: [{ code: 'NOT_FOUND', message: 'Colour not found' }],
        },
        { status: 404 },
      );
    }
    return HttpResponse.json({
      data: colour,
      meta: { timestamp: new Date().toISOString() },
    });
  }),
];
