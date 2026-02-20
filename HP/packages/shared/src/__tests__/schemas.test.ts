import { describe, expect, it } from 'vitest';
import {
  colourSchema,
  collectionSchema,
  coloursQuerySchema,
  hexSchema,
  rgbSchema,
  labSchema,
  paintFinishSchema,
} from '../schemas/index.js';

describe('hexSchema', () => {
  it('accepts valid hex colours', () => {
    expect(hexSchema.parse('#B8C9D4')).toBe('#B8C9D4');
    expect(hexSchema.parse('#000000')).toBe('#000000');
    expect(hexSchema.parse('#ffffff')).toBe('#ffffff');
  });

  it('rejects invalid hex colours', () => {
    expect(() => hexSchema.parse('B8C9D4')).toThrow();
    expect(() => hexSchema.parse('#GGG000')).toThrow();
    expect(() => hexSchema.parse('#FFF')).toThrow();
  });
});

describe('rgbSchema', () => {
  it('accepts valid RGB values', () => {
    expect(rgbSchema.parse({ r: 0, g: 128, b: 255 })).toEqual({ r: 0, g: 128, b: 255 });
  });

  it('rejects out-of-range values', () => {
    expect(() => rgbSchema.parse({ r: -1, g: 0, b: 0 })).toThrow();
    expect(() => rgbSchema.parse({ r: 0, g: 256, b: 0 })).toThrow();
  });
});

describe('labSchema', () => {
  it('accepts valid CIELAB values', () => {
    expect(labSchema.parse({ l: 50, a: -10, b: 20 })).toEqual({ l: 50, a: -10, b: 20 });
  });

  it('rejects out-of-range values', () => {
    expect(() => labSchema.parse({ l: 101, a: 0, b: 0 })).toThrow();
  });
});

describe('paintFinishSchema', () => {
  it('accepts valid finishes', () => {
    expect(paintFinishSchema.parse('matte')).toBe('matte');
    expect(paintFinishSchema.parse('semi-gloss')).toBe('semi-gloss');
  });

  it('rejects invalid finishes', () => {
    expect(() => paintFinishSchema.parse('eggshell')).toThrow();
  });
});

describe('colourSchema', () => {
  const validColour = {
    id: 'HMP-2045',
    sku: 'HMP-2045',
    name: 'Arctic Breeze',
    collectionId: 'col-1',
    hex: '#B8C9D4',
    rgb: { r: 184, g: 201, b: 212 },
    lab: { l: 80, a: -5, b: -8 },
    finish: 'matte' as const,
    active: true,
  };

  it('accepts a valid colour', () => {
    expect(colourSchema.parse(validColour)).toMatchObject(validColour);
  });

  it('accepts optional fields', () => {
    const full = { ...validColour, lrv: 55, tags: ['blue', 'cool'], sortOrder: 1 };
    expect(colourSchema.parse(full)).toMatchObject(full);
  });

  it('rejects missing required fields', () => {
    const { name: _, ...missing } = validColour;
    expect(() => colourSchema.parse(missing)).toThrow();
  });
});

describe('collectionSchema', () => {
  it('accepts a valid collection', () => {
    const collection = {
      id: 'col-1',
      name: 'Nordic Harmony 2026',
      active: true,
      colours: ['HMP-2045', 'HMP-2046'],
    };
    expect(collectionSchema.parse(collection)).toMatchObject(collection);
  });
});

describe('coloursQuerySchema', () => {
  it('applies defaults for page and limit', () => {
    const result = coloursQuerySchema.parse({});
    expect(result.page).toBe(1);
    expect(result.limit).toBe(50);
  });

  it('coerces string values', () => {
    const result = coloursQuerySchema.parse({ page: '2', limit: '100' });
    expect(result.page).toBe(2);
    expect(result.limit).toBe(100);
  });

  it('rejects limit above max', () => {
    expect(() => coloursQuerySchema.parse({ limit: 501 })).toThrow();
  });
});
