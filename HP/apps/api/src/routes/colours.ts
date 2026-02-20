import type { FastifyInstance } from 'fastify';
import { coloursQuerySchema } from '@hempel/shared/schemas';

export async function colourRoutes(app: FastifyInstance) {
  app.get('/colours', async (request, reply) => {
    const query = coloursQuerySchema.parse(request.query);
    const result = await app.colourService.list(query);

    return reply.send({
      data: result.items,
      meta: {
        pagination: {
          page: query.page,
          limit: query.limit,
          total: result.total,
        },
        timestamp: new Date().toISOString(),
      },
    });
  });

  app.get<{ Params: { id: string } }>('/colours/:id', async (request, reply) => {
    const { id } = request.params;
    const colour = await app.colourService.getBySku(id);

    if (!colour) {
      return reply.status(404).send({
        data: null,
        meta: { timestamp: new Date().toISOString() },
        errors: [{ code: 'NOT_FOUND', message: `Colour ${id} not found` }],
      });
    }

    return reply.send({
      data: colour,
      meta: { timestamp: new Date().toISOString() },
    });
  });
}
