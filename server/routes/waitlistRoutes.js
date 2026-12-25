import { Router } from 'express';

export function createWaitlistRouter(controller) {
  const router = Router();

  router.get('/', controller.listEntries);
  router.get('/:id', controller.getEntry);
  router.post('/', controller.createEntry);
  router.put('/:id', controller.updateEntry);
  router.delete('/:id', controller.deleteEntry);

  return router;
}
