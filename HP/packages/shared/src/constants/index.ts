export const API_V1 = '/api/v1' as const;

export const API_PATHS = {
  HEALTH: `${API_V1}/health`,
  PALETTES: `${API_V1}/palettes`,
  COLOURS: `${API_V1}/colours`,
  COLOURS_MATCH: `${API_V1}/colours/match`,
  SEGMENT: `${API_V1}/segment`,
  PROJECTS: `${API_V1}/projects`,
} as const;

export const COLOUR_FAMILIES = [
  'Blues',
  'Greens',
  'Neutrals',
  'Reds',
  'Yellows',
  'Oranges',
  'Purples',
  'Whites',
  'Blacks',
  'Browns',
] as const;

export type ColourFamily = (typeof COLOUR_FAMILIES)[number];

export const PAINT_FINISHES = ['matte', 'satin', 'gloss', 'semi-gloss'] as const;

export const PAGINATION = {
  DEFAULT_LIMIT: 50,
  MAX_LIMIT: 500,
} as const;

export const IMAGE_LIMITS = {
  MAX_FILE_SIZE_MB: 20,
  MIN_WIDTH: 640,
  MIN_HEIGHT: 480,
  MAX_WORKING_RESOLUTION: 2048,
  ACCEPTED_FORMATS: ['image/jpeg', 'image/png'] as const,
} as const;

export const CACHE_TTL = {
  PALETTE_SECONDS: 300,
} as const;

export const UNDO_HISTORY_STACK_SIZE = 20;
