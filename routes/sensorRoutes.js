import { Router } from 'express';
import { createSensorController } from '../controllers/sensorController.js';

export function createSensorRouter(useCases) {
  const router = Router();
  const controller = createSensorController(useCases);

  router.post('/lecturas', controller.recordReading);
  router.get('/sensores', controller.listSensors);
  router.get('/alertas', controller.listAlerts);

  return router;
}
