import { ValidationError } from './validationError.js';

export function validateReport(input) {
  const { id, latitud, longitud, altura } = input ?? {};

  if (typeof id !== 'string' || id.length !== 6 || /[^A-Za-z0-9]/.test(id) ||
      !Number.isFinite(latitud) || !Number.isFinite(longitud) ||
      !Number.isFinite(altura) || altura < 0) {
    throw new ValidationError();
  }

  return { id, latitud, longitud, altura };
}
