import { getAlert, validateReading } from '../models/reading.js';

export function createSensorUseCases(dao) {
  return {
    async recordReading(input) {
      const reading = validateReading(input);
      const alerta = getAlert(reading);
      const created = await dao.saveReading(reading, alerta);

      return { created, reading: { ...reading, alerta } };
    },
    listSensors() {
      return dao.listSensors();
    },
    listAlerts() {
      return dao.listAlerts();
    }
  };
}
