import { createMemoryDroneDao } from '../dao/memoryDroneDao.js';
import { restrictedZones } from '../models/restrictedZones.js';
import { createDroneUseCases as buildUseCases } from '../usecases/droneUseCases.js';

export function createDroneUseCases() {
  return buildUseCases(createMemoryDroneDao(), restrictedZones);
}
