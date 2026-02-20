/**
 * Database seed script — populates palettes and colours for development.
 * Run with: npx tsx src/db/seed.ts  (from apps/api)
 */
import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema.js';

const DATABASE_URL =
  process.env.DATABASE_URL ?? 'postgresql://hempel:hempel@localhost:5432/hempel_colour';

const client = postgres(DATABASE_URL, { max: 1 });
const db = drizzle(client, { schema });

// ── Palette definitions ──────────────────────────────────────────────────────

const paletteData = [
  {
    name: 'Neutrals & Whites',
    description: 'Timeless neutral and white tones for versatile spaces',
    season: 'Perennial',
    active: true,
    sortOrder: 1,
  },
  {
    name: 'Blues & Teals',
    description: 'Calming blues and refreshing teals from sky to sea',
    season: 'Spring/Summer 2026',
    active: true,
    sortOrder: 2,
  },
  {
    name: 'Greens & Olives',
    description: 'Nature-inspired greens from sage to deep forest',
    season: 'Spring/Summer 2026',
    active: true,
    sortOrder: 3,
  },
  {
    name: 'Warm Tones',
    description: 'Earthy reds, terracotta, amber and warm ochres',
    season: 'Autumn/Winter 2026',
    active: true,
    sortOrder: 4,
  },
  {
    name: 'Moody & Dark',
    description: 'Deep, dramatic tones for bold statement spaces',
    season: 'Autumn/Winter 2026',
    active: true,
    sortOrder: 5,
  },
];

// ── Colour definitions ───────────────────────────────────────────────────────

type ColourSeed = {
  sku: string;
  name: string;
  paletteName: string;
  hex: string;
  r: number; g: number; b: number;
  labL: number; labA: number; labB: number;
  lrv?: number;
  finish: 'matte' | 'satin' | 'gloss' | 'semi-gloss';
  tags: string[];
};

const colourData: ColourSeed[] = [
  // ── Neutrals & Whites ──
  { sku: 'HEM-W001', name: 'Arctic White',       paletteName: 'Neutrals & Whites', hex: '#F8F8F6', r:248,g:248,b:246, labL:97.4,labA:-0.3,labB:0.8,  lrv:92, finish:'matte',     tags:['Whites','Neutrals'] },
  { sku: 'HEM-W002', name: 'Warm Linen',         paletteName: 'Neutrals & Whites', hex: '#EDE8DC', r:237,g:232,b:220, labL:91.8,labA:0.5,labB:6.1,   lrv:80, finish:'matte',     tags:['Whites','Neutrals','Warm'] },
  { sku: 'HEM-W003', name: 'Pale Stone',         paletteName: 'Neutrals & Whites', hex: '#D9D4C7', r:217,g:212,b:199, labL:84.3,labA:0.3,labB:5.9,   lrv:69, finish:'matte',     tags:['Neutrals','Greys'] },
  { sku: 'HEM-W004', name: 'Dove Grey',          paletteName: 'Neutrals & Whites', hex: '#B8B4AE', r:184,g:180,b:174, labL:72.6,labA:0.2,labB:2.8,   lrv:50, finish:'satin',     tags:['Neutrals','Greys'] },
  { sku: 'HEM-W005', name: 'Pebble Shore',       paletteName: 'Neutrals & Whites', hex: '#9E9A93', r:158,g:154,b:147, labL:62.8,labA:0.4,labB:3.1,   lrv:36, finish:'matte',     tags:['Neutrals','Greys'] },
  { sku: 'HEM-W006', name: 'Chalk Dust',         paletteName: 'Neutrals & Whites', hex: '#F2EEE4', r:242,g:238,b:228, labL:94.0,labA:0.3,labB:5.0,   lrv:86, finish:'matte',     tags:['Whites','Neutrals'] },
  { sku: 'HEM-W007', name: 'Cloud Nine',         paletteName: 'Neutrals & Whites', hex: '#E8E6E1', r:232,g:230,b:225, labL:90.7,labA:0.1,labB:2.4,   lrv:79, finish:'satin',     tags:['Whites','Neutrals'] },
  { sku: 'HEM-W008', name: 'Sand Dune',          paletteName: 'Neutrals & Whites', hex: '#CEC5B0', r:206,g:197,b:176, labL:79.3,labA:1.0,labB:10.4,  lrv:59, finish:'matte',     tags:['Neutrals','Browns','Warm'] },

  // ── Blues & Teals ──
  { sku: 'HEM-B001', name: 'Nordic Sky',         paletteName: 'Blues & Teals',     hex: '#BFCFE3', r:191,g:207,b:227, labL:81.5,labA:-2.2,labB:-10.2, lrv:62, finish:'matte',     tags:['Blues'] },
  { sku: 'HEM-B002', name: 'Coastal Blue',       paletteName: 'Blues & Teals',     hex: '#7FA3C8', r:127,g:163,b:200, labL:64.4,labA:-4.1,labB:-19.6, lrv:36, finish:'satin',     tags:['Blues'] },
  { sku: 'HEM-B003', name: 'Ocean Deep',         paletteName: 'Blues & Teals',     hex: '#3D6FA3', r:61,g:111,b:163,  labL:45.0,labA:-5.2,labB:-31.5, lrv:16, finish:'matte',     tags:['Blues'] },
  { sku: 'HEM-B004', name: 'Midnight Harbour',   paletteName: 'Blues & Teals',     hex: '#1B3D6F', r:27,g:61,b:111,   labL:25.5,labA:0.1,labB:-28.4,  lrv:5,  finish:'matte',     tags:['Blues','Moody'] },
  { sku: 'HEM-B005', name: 'Sea Glass',          paletteName: 'Blues & Teals',     hex: '#7FBFBF', r:127,g:191,b:191, labL:72.8,labA:-17.3,labB:-7.2,  lrv:48, finish:'satin',     tags:['Blues','Teals'] },
  { sku: 'HEM-B006', name: 'Teal Lagoon',        paletteName: 'Blues & Teals',     hex: '#3D8080', r:61,g:128,b:128,  labL:49.5,labA:-18.9,labB:-8.9,  lrv:20, finish:'matte',     tags:['Teals'] },
  { sku: 'HEM-B007', name: 'Powder Blue',        paletteName: 'Blues & Teals',     hex: '#D0E0EE', r:208,g:224,b:238, labL:88.0,labA:-3.0,labB:-8.6,   lrv:74, finish:'matte',     tags:['Blues'] },
  { sku: 'HEM-B008', name: 'Denim Wash',         paletteName: 'Blues & Teals',     hex: '#6080A8', r:96,g:128,b:168,  labL:52.3,labA:-2.8,labB:-20.5,  lrv:24, finish:'satin',     tags:['Blues'] },

  // ── Greens & Olives ──
  { sku: 'HEM-G001', name: 'Morning Sage',       paletteName: 'Greens & Olives',   hex: '#C2CDB0', r:194,g:205,b:176, labL:80.5,labA:-7.0,labB:10.6,  lrv:60, finish:'matte',     tags:['Greens'] },
  { sku: 'HEM-G002', name: 'Sage Whisper',       paletteName: 'Greens & Olives',   hex: '#A3B898', r:163,g:184,b:152, labL:72.1,labA:-9.7,labB:11.2,  lrv:47, finish:'matte',     tags:['Greens'] },
  { sku: 'HEM-G003', name: 'Fern Green',         paletteName: 'Greens & Olives',   hex: '#5C8050', r:92,g:128,b:80,   labL:50.0,labA:-18.8,labB:17.6, lrv:20, finish:'satin',     tags:['Greens'] },
  { sku: 'HEM-G004', name: 'Deep Foliage',       paletteName: 'Greens & Olives',   hex: '#2E5E38', r:46,g:94,b:56,    labL:35.8,labA:-20.6,labB:13.3, lrv:9,  finish:'matte',     tags:['Greens','Moody'] },
  { sku: 'HEM-G005', name: 'Olive Branch',       paletteName: 'Greens & Olives',   hex: '#8B8A50', r:139,g:138,b:80,  labL:55.4,labA:-6.4,labB:27.7,  lrv:27, finish:'matte',     tags:['Greens','Olives'] },
  { sku: 'HEM-G006', name: 'Mossy Stone',        paletteName: 'Greens & Olives',   hex: '#6B7250', r:107,g:114,b:80,  labL:45.4,labA:-7.7,labB:17.1,  lrv:17, finish:'matte',     tags:['Greens','Olives'] },
  { sku: 'HEM-G007', name: 'Pale Eucalyptus',    paletteName: 'Greens & Olives',   hex: '#D4DECE', r:212,g:222,b:206, labL:87.0,labA:-5.6,labB:6.5,   lrv:73, finish:'matte',     tags:['Greens'] },
  { sku: 'HEM-G008', name: 'Dark Olive',         paletteName: 'Greens & Olives',   hex: '#4A4D30', r:74,g:77,b:48,    labL:30.6,labA:-5.5,labB:15.1,  lrv:7,  finish:'matte',     tags:['Greens','Olives','Moody'] },

  // ── Warm Tones ──
  { sku: 'HEM-R001', name: 'Terracotta Dust',    paletteName: 'Warm Tones',        hex: '#C87050', r:200,g:112,b:80,  labL:55.1,labA:27.5,labB:30.4,  lrv:25, finish:'matte',     tags:['Reds','Oranges','Warm'] },
  { sku: 'HEM-R002', name: 'Burnt Sienna',       paletteName: 'Warm Tones',        hex: '#A04830', r:160,g:72,b:48,   labL:40.1,labA:30.2,labB:26.8,  lrv:13, finish:'matte',     tags:['Reds','Warm'] },
  { sku: 'HEM-R003', name: 'Coral Blush',        paletteName: 'Warm Tones',        hex: '#E8A090', r:232,g:160,b:144, labL:72.6,labA:22.2,labB:13.9,  lrv:48, finish:'satin',     tags:['Reds','Oranges','Warm'] },
  { sku: 'HEM-R004', name: 'Amber Glow',         paletteName: 'Warm Tones',        hex: '#D4900C', r:212,g:144,b:12,  labL:62.4,labA:14.4,labB:62.8,  lrv:33, finish:'satin',     tags:['Yellows','Oranges','Warm'] },
  { sku: 'HEM-R005', name: 'Honey Gold',         paletteName: 'Warm Tones',        hex: '#D4A840', r:212,g:168,b:64,  labL:70.4,labA:5.7,labB:52.3,   lrv:43, finish:'matte',     tags:['Yellows','Warm'] },
  { sku: 'HEM-R006', name: 'Desert Rose',        paletteName: 'Warm Tones',        hex: '#C09080', r:192,g:144,b:128, labL:63.4,labA:14.6,labB:13.5,  lrv:33, finish:'matte',     tags:['Reds','Neutrals','Warm'] },
  { sku: 'HEM-R007', name: 'Ochre Earth',        paletteName: 'Warm Tones',        hex: '#B88840', r:184,g:136,b:64,  labL:59.6,labA:9.9,labB:44.3,   lrv:28, finish:'matte',     tags:['Yellows','Browns','Warm'] },
  { sku: 'HEM-R008', name: 'Warm Clay',          paletteName: 'Warm Tones',        hex: '#C8A080', r:200,g:160,b:128, labL:68.2,labA:10.2,labB:20.8,  lrv:40, finish:'matte',     tags:['Browns','Warm','Neutrals'] },

  // ── Moody & Dark ──
  { sku: 'HEM-D001', name: 'Charcoal Storm',     paletteName: 'Moody & Dark',      hex: '#3A3C40', r:58,g:60,b:64,    labL:24.5,labA:-0.4,labB:-2.8,  lrv:4,  finish:'matte',     tags:['Blacks','Greys','Moody'] },
  { sku: 'HEM-D002', name: 'Slate Night',        paletteName: 'Moody & Dark',      hex: '#505868', r:80,g:88,b:104,   labL:36.2,labA:-1.1,labB:-9.6,  lrv:9,  finish:'matte',     tags:['Greys','Blues','Moody'] },
  { sku: 'HEM-D003', name: 'Ink Black',          paletteName: 'Moody & Dark',      hex: '#1C1E22', r:28,g:30,b:34,    labL:8.0,labA:-0.2,labB:-2.5,   lrv:1,  finish:'matte',     tags:['Blacks','Moody'] },
  { sku: 'HEM-D004', name: 'Forest Shadow',      paletteName: 'Moody & Dark',      hex: '#2A3830', r:42,g:56,b:48,    labL:21.8,labA:-7.5,labB:3.4,   lrv:4,  finish:'matte',     tags:['Greens','Moody'] },
  { sku: 'HEM-D005', name: 'Plum Noir',          paletteName: 'Moody & Dark',      hex: '#402840', r:64,g:40,b:64,    labL:21.2,labA:14.1,labB:-12.9, lrv:3,  finish:'matte',     tags:['Purples','Moody'] },
  { sku: 'HEM-D006', name: 'Deep Navy',          paletteName: 'Moody & Dark',      hex: '#18284A', r:24,g:40,b:74,    labL:16.7,labA:2.8,labB:-22.5,  lrv:2,  finish:'matte',     tags:['Blues','Moody'] },
  { sku: 'HEM-D007', name: 'Storm Grey',         paletteName: 'Moody & Dark',      hex: '#606870', r:96,g:104,b:112,  labL:43.1,labA:-1.3,labB:-4.8,  lrv:15, finish:'satin',     tags:['Greys','Moody'] },
  { sku: 'HEM-D008', name: 'Smoked Aubergine',   paletteName: 'Moody & Dark',      hex: '#50304A', r:80,g:48,b:74,    labL:24.9,labA:15.4,labB:-10.9, lrv:5,  finish:'matte',     tags:['Purples','Moody'] },
];

// ── Runner ───────────────────────────────────────────────────────────────────

async function seed() {
  console.log('🌱 Seeding database...');

  // Insert palettes and capture their IDs
  console.log('  → Inserting palettes...');
  const insertedPalettes = await db
    .insert(schema.palettes)
    .values(
      paletteData.map((p) => ({
        name: p.name,
        description: p.description,
        season: p.season,
        active: p.active,
        sortOrder: p.sortOrder,
      })),
    )
    .onConflictDoNothing()
    .returning({ id: schema.palettes.id, name: schema.palettes.name });

  // Build name → id map
  const paletteMap = new Map<string, number>(insertedPalettes.map((p) => [p.name, p.id]));

  // If any palettes already existed, fetch them
  if (paletteMap.size < paletteData.length) {
    const existing = await db.select({ id: schema.palettes.id, name: schema.palettes.name }).from(schema.palettes);
    for (const p of existing) paletteMap.set(p.name, p.id);
  }

  console.log(`  ✓ ${paletteMap.size} palettes ready`);

  // Insert colours
  console.log('  → Inserting colours...');
  let inserted = 0;
  for (const c of colourData) {
    const paletteId = paletteMap.get(c.paletteName);
    if (!paletteId) {
      console.warn(`  ⚠ Palette not found for colour ${c.sku}: "${c.paletteName}"`);
      continue;
    }
    await db
      .insert(schema.colours)
      .values({
        sku: c.sku,
        name: c.name,
        paletteId,
        hex: c.hex,
        rgbR: c.r,
        rgbG: c.g,
        rgbB: c.b,
        labL: c.labL,
        labA: c.labA,
        labB: c.labB,
        lrv: c.lrv,
        finish: c.finish,
        tags: JSON.stringify(c.tags),
        active: true,
        sortOrder: 0,
      })
      .onConflictDoNothing();
    inserted++;
  }

  console.log(`  ✓ ${inserted} colours inserted`);
  console.log('✅ Seed complete!');
}

seed()
  .catch((err) => {
    console.error('❌ Seed failed:', err);
    process.exit(1);
  })
  .finally(() => client.end());
