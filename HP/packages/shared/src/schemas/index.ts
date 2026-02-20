import { z } from 'zod/v4';

export const rgbSchema = z.object({
  r: z.number().int().min(0).max(255),
  g: z.number().int().min(0).max(255),
  b: z.number().int().min(0).max(255),
});

export const labSchema = z.object({
  l: z.number().min(0).max(100),
  a: z.number().min(-128).max(127),
  b: z.number().min(-128).max(127),
});

export const paintFinishSchema = z.enum(['matte', 'satin', 'gloss', 'semi-gloss']);

export const hexSchema = z.string().regex(/^#[0-9A-Fa-f]{6}$/, { error: 'Invalid hex colour' });

export const colourSchema = z.object({
  id: z.string().min(1),
  sku: z.string().min(1),
  name: z.string().min(1),
  collectionId: z.string().min(1),
  hex: hexSchema,
  rgb: rgbSchema,
  lab: labSchema,
  lrv: z.number().min(0).max(100).optional(),
  finish: paintFinishSchema,
  productCodes: z.array(z.string()).optional(),
  tags: z.array(z.string()).optional(),
  active: z.boolean(),
  sortOrder: z.number().int().optional(),
  coordinatingColours: z.array(z.string()).optional(),
  localizedNames: z.record(z.string(), z.string()).optional(),
});

export const collectionSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  description: z.string().optional(),
  season: z.string().optional(),
  launchDate: z.string().optional(),
  active: z.boolean(),
  sortOrder: z.number().int().optional(),
  colours: z.array(z.string()),
});

export const paginationSchema = z.object({
  page: z.number().int().min(1),
  limit: z.number().int().min(1).max(500),
  total: z.number().int().min(0),
});

export const apiResponseSchema = <T extends z.ZodType<unknown>>(dataSchema: T) =>
  z.object({
    data: dataSchema,
    meta: z.object({
      pagination: paginationSchema.optional(),
      timestamp: z.string(),
    }),
    errors: z
      .array(
        z.object({
          code: z.string(),
          message: z.string(),
        }),
      )
      .optional(),
  });

export const coloursQuerySchema = z.object({
  family: z.string().optional(),
  collection: z.string().optional(),
  finish: paintFinishSchema.optional(),
  active: z.coerce.boolean().optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(500).default(50),
});
