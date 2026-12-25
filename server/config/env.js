import 'dotenv/config';

const parsedPort = Number.parseInt(process.env.PORT ?? '4000', 10);

export const env = {
  port: Number.isNaN(parsedPort) ? 4000 : parsedPort,
  host: process.env.HOST ?? '0.0.0.0',
  nodeEnv: process.env.NODE_ENV ?? 'development',
  corsOrigin: process.env.CORS_ORIGIN ?? 'http://localhost:5173',
  seedDemoData: (process.env.SEED_DEMO_DATA ?? 'true').toLowerCase() === 'true',
};
