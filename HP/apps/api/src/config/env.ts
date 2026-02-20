export const env = {
  nodeEnv: process.env.NODE_ENV ?? 'development',
  port: Number(process.env.API_PORT ?? 3001),
  host: process.env.API_HOST ?? '0.0.0.0',
  logLevel: process.env.LOG_LEVEL ?? 'info',
  databaseUrl:
    process.env.DATABASE_URL ??
    'postgresql://hempel:hempel@localhost:5432/hempel_colour',
  jwtSecret: process.env.JWT_SECRET ?? 'dev-secret-change-me',
  payloadSecret: process.env.PAYLOAD_SECRET ?? 'dev-secret-change-me',
  corsOrigin: process.env.CORS_ORIGIN ?? 'http://localhost:5173',
} as const;

export type Env = typeof env;
