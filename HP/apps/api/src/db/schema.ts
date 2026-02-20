import {
  pgTable,
  text,
  varchar,
  integer,
  boolean,
  real,
  timestamp,
  serial,
} from 'drizzle-orm/pg-core';

// ── Palettes (Collections) ──────────────────────────────

export const palettes = pgTable('palettes', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  description: text('description'),
  season: varchar('season', { length: 100 }),
  launchDate: timestamp('launch_date'),
  active: boolean('active').notNull().default(true),
  sortOrder: integer('sort_order').notNull().default(0),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

// ── Colours ─────────────────────────────────────────────

export const colours = pgTable('colours', {
  id: serial('id').primaryKey(),
  sku: varchar('sku', { length: 50 }).notNull().unique(),
  name: varchar('name', { length: 255 }).notNull(),
  paletteId: integer('palette_id')
    .notNull()
    .references(() => palettes.id),
  hex: varchar('hex', { length: 7 }).notNull(),
  rgbR: integer('rgb_r').notNull(),
  rgbG: integer('rgb_g').notNull(),
  rgbB: integer('rgb_b').notNull(),
  labL: real('lab_l').notNull(),
  labA: real('lab_a').notNull(),
  labB: real('lab_b').notNull(),
  lrv: real('lrv'),
  finish: varchar('finish', { length: 20 }).notNull(),
  tags: text('tags'), // JSON array stored as text
  active: boolean('active').notNull().default(true),
  sortOrder: integer('sort_order').notNull().default(0),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

// ── Media ───────────────────────────────────────────────

export const media = pgTable('media', {
  id: serial('id').primaryKey(),
  title: varchar('title', { length: 255 }).notNull(),
  alt: varchar('alt', { length: 255 }).notNull(),
  mimeType: varchar('mime_type', { length: 50 }).notNull(),
  filesize: integer('filesize'),
  width: integer('width'),
  height: integer('height'),
  filename: varchar('filename', { length: 512 }).notNull(),
  url: text('url').notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

// ── Admin Users ─────────────────────────────────────────

export const adminUsers = pgTable('admin_users', {
  id: serial('id').primaryKey(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  name: varchar('name', { length: 255 }).notNull(),
  passwordHash: text('password_hash').notNull(),
  role: varchar('role', { length: 20 }).notNull().default('editor'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

// ── Type exports ────────────────────────────────────────

export type Palette = typeof palettes.$inferSelect;
export type NewPalette = typeof palettes.$inferInsert;
export type Colour = typeof colours.$inferSelect;
export type NewColour = typeof colours.$inferInsert;
export type Media = typeof media.$inferSelect;
export type AdminUser = typeof adminUsers.$inferSelect;
