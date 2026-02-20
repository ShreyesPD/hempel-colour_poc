import { describe, expect, it, afterAll } from 'vitest';
import { buildApp } from '../../app.js';
import type { FastifyInstance } from 'fastify';

describe('Core server', () => {
  let app: FastifyInstance;

  afterAll(async () => {
    await app?.close();
  });

  it('boots without error', async () => {
    app = await buildApp({ logger: false, skipServices: true });
    expect(app).toBeDefined();
  });

  describe('GET /api/v1/health', () => {
    it('returns 200 with status ok', async () => {
      app = await buildApp({ logger: false, skipServices: true });
      const response = await app.inject({
        method: 'GET',
        url: '/api/v1/health',
      });

      expect(response.statusCode).toBe(200);
      const body = response.json();
      expect(body.status).toBe('ok');
      expect(body.version).toBe('0.1.0');
      expect(body.timestamp).toBeDefined();
    });
  });

  describe('404 handler', () => {
    it('returns structured 404 for unknown routes', async () => {
      app = await buildApp({ logger: false, skipServices: true });
      const response = await app.inject({
        method: 'GET',
        url: '/does-not-exist',
      });

      expect(response.statusCode).toBe(404);
      const body = response.json();
      expect(body.errors[0].code).toBe('NOT_FOUND');
      expect(body.meta.timestamp).toBeDefined();
    });
  });

  describe('CORS', () => {
    it('includes access-control-allow-origin header', async () => {
      app = await buildApp({ logger: false, skipServices: true });
      const response = await app.inject({
        method: 'OPTIONS',
        url: '/api/v1/health',
        headers: {
          origin: 'http://localhost:5173',
          'access-control-request-method': 'GET',
        },
      });

      expect(response.headers['access-control-allow-origin']).toBe(
        'http://localhost:5173',
      );
    });
  });
});
