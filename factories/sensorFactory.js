import { createJsonSensorDao } from '../dao/jsonSensorDao.js';
import { createSensorUseCases as buildUseCases } from '../usecases/sensorUseCases.js';

export function createSensorUseCases(file = new URL('../data/sensors.json', import.meta.url)) {
  return buildUseCases(createJsonSensorDao(file));
}
