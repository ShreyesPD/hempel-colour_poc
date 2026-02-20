import type { FastifyInstance } from 'fastify';
import type { HealthStatus } from '@hempel/shared/types';

export async function healthRoutes(app: FastifyInstance) {
  app.get('/api/v1/health', async (_request, reply) => {
    const status: HealthStatus = {
      status: 'ok',
      version: '0.1.0',
      timestamp: new Date().toISOString(),
    };
    return reply.send(status);
  });
}
