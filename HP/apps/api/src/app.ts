import Fastify from 'fastify';
import cors from '@fastify/cors';
import type { FastifyInstance, FastifyError } from 'fastify';
import { env } from './config/env.js';
import { healthRoutes } from './routes/health.js';
import { paletteRoutes } from './routes/palettes.js';
import { colourRoutes } from './routes/colours.js';
import servicesPlugin from './plugins/services.js';
import payloadPlugin from './plugins/payload.js';

export interface AppOptions {
  logger?: boolean | object;
  skipServices?: boolean;
}

export async function buildApp(opts?: AppOptions): Promise<FastifyInstance> {
  const app = Fastify({
    logger: opts?.logger ?? { level: env.logLevel },
  });

  // CORS
  await app.register(cors, {
    origin: env.corsOrigin,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  });

  // Global error handler
  app.setErrorHandler((error: FastifyError, _request, reply) => {
    const statusCode = error.statusCode ?? 500;
    app.log.error(error);
    reply.status(statusCode).send({
      data: null,
      meta: { timestamp: new Date().toISOString() },
      errors: [
        {
          code: error.code ?? 'INTERNAL_ERROR',
          message:
            statusCode >= 500
              ? 'Internal server error'
              : error.message,
        },
      ],
    });
  });

  // 404 handler
  app.setNotFoundHandler((_request, reply) => {
    reply.status(404).send({
      data: null,
      meta: { timestamp: new Date().toISOString() },
      errors: [{ code: 'NOT_FOUND', message: 'Route not found' }],
    });
  });

  // Plugins (skip DB-dependent plugins in unit tests)
  if (!opts?.skipServices) {
    await app.register(servicesPlugin);
    await app.register(payloadPlugin);
  }

  // Routes
  await app.register(healthRoutes);
  await app.register(paletteRoutes, { prefix: '/api/v1' });
  await app.register(colourRoutes, { prefix: '/api/v1' });

  return app;
}
