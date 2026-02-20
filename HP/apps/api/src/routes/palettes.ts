import type { FastifyInstance } from 'fastify';

export async function paletteRoutes(app: FastifyInstance) {
  app.get('/palettes', async (_request, reply) => {
    const items = await app.paletteService.list();

    return reply.send({
      data: items,
      meta: { timestamp: new Date().toISOString() },
    });
  });

  app.get<{ Params: { id: string } }>('/palettes/:id', async (request, reply) => {
    const id = Number(request.params.id);

    if (Number.isNaN(id)) {
      return reply.status(400).send({
        data: null,
        meta: { timestamp: new Date().toISOString() },
        errors: [{ code: 'INVALID_ID', message: 'Palette ID must be a number' }],
      });
    }

    const palette = await app.paletteService.getById(id);

    if (!palette) {
      return reply.status(404).send({
        data: null,
        meta: { timestamp: new Date().toISOString() },
        errors: [{ code: 'NOT_FOUND', message: `Palette ${id} not found` }],
      });
    }

    return reply.send({
      data: palette,
      meta: { timestamp: new Date().toISOString() },
    });
  });
}
