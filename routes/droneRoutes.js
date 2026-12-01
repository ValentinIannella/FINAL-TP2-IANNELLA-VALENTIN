import { Router } from 'express';
import { createDroneController } from '../controllers/droneController.js';

export function createDroneRouter(useCases) {
  const router = Router();
  const controller = createDroneController(useCases);

  router.post('/drones', controller.recordReport);
  router.get('/drones', controller.listDrones);

  return router;
}
