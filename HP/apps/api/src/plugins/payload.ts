import type { FastifyInstance } from 'fastify';
import fp from 'fastify-plugin';
import { env } from '../config/env.js';

async function payloadPlugin(app: FastifyInstance) {
  if (env.nodeEnv === 'test' || process.env.PAYLOAD_CMS_ENABLED !== 'true') {
    app.log.info('Payload CMS disabled (set PAYLOAD_CMS_ENABLED=true to enable)');
    return;
  }

  // Dynamic import avoids pulling Payload into test bundles
  const { getPayload } = await import('payload');
  const payloadConfig = (await import('../payload.config.js')).default;

  const payload = await getPayload({ config: payloadConfig });

  app.decorate('payload', payload);
  app.log.info('Payload CMS initialized');
}

export default fp(payloadPlugin, { name: 'payload' });
