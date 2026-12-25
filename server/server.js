import { createApp } from './app.js';
import { env } from './config/env.js';
import { DEMO_SEED_ENTRIES } from './constants/waitlist.js';
import { InMemoryWaitlistRepository } from './repositories/waitlistRepository.js';

const repository = new InMemoryWaitlistRepository(env.seedDemoData ? DEMO_SEED_ENTRIES : []);
const app = createApp({ repository, corsOrigin: env.corsOrigin });

const server = app.listen(env.port, env.host, () => {
  console.info(`Game Waitlist API listening on http://${env.host}:${env.port}`);
  if (env.seedDemoData) {
    console.info('Loaded fictional sample entries (in-memory storage resets on restart).');
  }
});

function handleShutdown(signal) {
  console.info(`Received ${signal}; shutting down gracefully.`);
  server.close(() => {
    process.exit(0);
  });
}

process.on('SIGINT', () => handleShutdown('SIGINT'));
process.on('SIGTERM', () => handleShutdown('SIGTERM'));
