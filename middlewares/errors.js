import { ValidationError } from '../models/validationError.js';

export function notFound(req, res) {
  res.status(404).json({ errorMsg: 'Ruta no encontrada.' });
}

export function handleError(error, req, res, next) {
  if (res.headersSent) {
    return next(error);
  }

  if (error instanceof ValidationError) {
    return res.status(400).json({ errorMsg: error.message });
  }
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ errorMsg: 'El cuerpo de la solicitud contiene JSON inválido.' });
  }
  if (error.status >= 400 && error.status < 500) {
    return res.status(error.status).json({ errorMsg: error.message });
  }

  console.error(error);
  return res.status(500).json({ errorMsg: 'Error interno del servidor.' });
}
