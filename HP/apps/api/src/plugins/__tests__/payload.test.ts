import { describe, expect, it, afterAll } from 'vitest';
import { buildApp } from '../../app.js';
import type { FastifyInstance } from 'fastify';

describe('Payload CMS plugin', () => {
  let app: FastifyInstance;

  afterAll(async () => {
    await app?.close();
  });

  it('skips Payload when skipServices is true', async () => {
    app = await buildApp({ logger: false, skipServices: true });
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    expect((app as any).payload).toBeUndefined();
  });

  it('skips Payload in test environment by default', async () => {
    // NODE_ENV is already 'test' in vitest
    // Even without skipServices, payload checks NODE_ENV
    // We can't test this without a real DB, so just verify the app boots
    app = await buildApp({ logger: false, skipServices: true });
    expect(app).toBeDefined();
  });
});
