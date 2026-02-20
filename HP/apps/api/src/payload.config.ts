import { buildConfig } from 'payload';
import { lexicalEditor } from '@payloadcms/richtext-lexical';
import { postgresAdapter } from '@payloadcms/db-postgres';
import { Colours } from './db/collections/colours.js';
import { Palettes } from './db/collections/palettes.js';
import { AdminUsers } from './db/collections/admin-users.js';
import { Media } from './db/collections/media.js';

export default buildConfig({
  secret: process.env.PAYLOAD_SECRET ?? 'dev-secret-change-me',
  editor: lexicalEditor(),
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL ?? 'postgresql://hempel:hempel@localhost:5432/hempel_colour',
    },
  }),
  collections: [Colours, Palettes, AdminUsers, Media],
  typescript: {
    outputFile: './src/payload-types.ts',
  },
});
