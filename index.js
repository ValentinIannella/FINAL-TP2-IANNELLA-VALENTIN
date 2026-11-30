import express from 'express';
import { createSensorRouter } from './routes/sensorRoutes.js';
import { createSensorUseCases } from './factories/sensorFactory.js';
import { notFound, handleError } from './middlewares/errors.js';

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(createSensorRouter(createSensorUseCases()));
app.use(notFound);
app.use(handleError);

export const server = app.listen(port, () => {
  console.log(`API de sensores escuchando en el puerto ${server.address().port}`);
});
