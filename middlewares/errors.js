import { ValidationError } from '../models/validationError.js';

export function notFound(req, res) {
  res.status(404).json({ errorMsg: 'Ruta no encontrada.' });
}

export function handleError(error, req, res, next) {
  if (res.headersSent) {
    return next(error);
  }

  if (error instanceof ValidationError || error.type === 'entity.parse.failed') {
    return res.status(400).json({ guardado: false });
  }
  if (error.status >= 400 && error.status < 500) {
    return res.status(error.status).json({ errorMsg: error.message });
  }

  console.error(error);
  return res.status(500).json({ errorMsg: 'Error interno del servidor.' });
}
