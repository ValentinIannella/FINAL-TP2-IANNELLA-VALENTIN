import { ValidationError } from './validationError.js';

const thresholds = {
  TEMPERATURA: (value) => value > 35 ? 'TEMPERATURA alta' : null,
  HUMEDAD: (value) => value < 20 ? 'HUMEDAD baja' : null,
  CO2: (value) => value > 1000 ? 'CO2 alto' : null
};

const isoTimestamp = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/;

export function validateReading(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new ValidationError('Se esperaba un objeto JSON con la lectura.');
  }

  const { id, tipo, valor, timestamp } = input;
  if (typeof id !== 'string' || id.length !== 8 || !/^[A-Za-z0-9]+$/.test(id)) {
    throw new ValidationError('El id debe tener exactamente 8 caracteres alfanuméricos.');
  }
  if (typeof tipo !== 'string' || !Object.hasOwn(thresholds, tipo)) {
    throw new ValidationError('El tipo debe ser TEMPERATURA, HUMEDAD o CO2.');
  }
  if (!Number.isFinite(valor)) {
    throw new ValidationError('El valor debe ser un número válido.');
  }
  if (typeof timestamp !== 'string' || !isoTimestamp.test(timestamp) ||
      !Number.isFinite(Date.parse(timestamp)) ||
      new Date(Date.parse(timestamp.slice(0, 10))).toISOString().slice(0, 10) !== timestamp.slice(0, 10)) {
    throw new ValidationError('El timestamp debe ser una fecha y hora ISO válida con zona horaria.');
  }

  return { id, tipo, valor, timestamp };
}

export function getAlert({ tipo, valor }) {
  return thresholds[tipo](valor);
}
