import type { FastifyInstance } from 'fastify';
import fp from 'fastify-plugin';
import { getDb } from '../db/index.js';
import { createColourService, type ColourService } from '../services/colour-service.js';
import { createPaletteService, type PaletteService } from '../services/palette-service.js';

declare module 'fastify' {
  interface FastifyInstance {
    colourService: ColourService;
    paletteService: PaletteService;
  }
}

async function servicesPlugin(app: FastifyInstance) {
  const db = getDb();
  app.decorate('colourService', createColourService(db));
  app.decorate('paletteService', createPaletteService(db));
}

export default fp(servicesPlugin, { name: 'services' });
