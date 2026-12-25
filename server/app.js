import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { createWaitlistController } from './controllers/waitlistController.js';
import { errorHandler } from './middleware/errorHandler.js';
import { notFoundHandler } from './middleware/notFoundHandler.js';
import { InMemoryWaitlistRepository } from './repositories/waitlistRepository.js';
import { createWaitlistRouter } from './routes/waitlistRoutes.js';
import { createWaitlistService } from './services/waitlistService.js';

export function createApp({ repository = new InMemoryWaitlistRepository(), corsOrigin } = {}) {
  const app = express();
  const allowedOrigins = corsOrigin
    ? corsOrigin
        .split(',')
        .map((origin) => origin.trim().replace(/\/+$/, ''))
        .filter(Boolean)
    : undefined;

  app.disable('x-powered-by');
  app.use(helmet());
  app.use(
    cors(
      allowedOrigins && allowedOrigins.length > 0
        ? { origin: allowedOrigins }
        : undefined
    )
  );
  app.use(express.json({ limit: '16kb' }));

  const waitlistService = createWaitlistService(repository);
  const waitlistController = createWaitlistController(waitlistService);

  app.use('/api/waitlist', createWaitlistRouter(waitlistController));

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
