import { validateReport } from '../models/drone.js';
import { findNearestAlert } from '../models/restrictedZones.js';

export function createDroneUseCases(dao, zones) {
  return {
    recordReport(input) {
      const drone = validateReport(input);
      dao.save({ ...drone, fechaActualizacion: new Date().toISOString() });

      return { guardado: true, alerta: findNearestAlert(drone, zones) };
    },
    listDrones() {
      return dao.list();
    }
  };
}
