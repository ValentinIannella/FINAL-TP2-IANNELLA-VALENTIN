import express from 'express';
import { createDroneRouter } from './routes/droneRoutes.js';
import { createDroneUseCases } from './factories/droneFactory.js';
import { notFound, handleError } from './middlewares/errors.js';

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(createDroneRouter(createDroneUseCases()));
app.use(notFound);
app.use(handleError);

export const server = app.listen(port, () => {
  console.log(`API de drones escuchando en el puerto ${server.address().port}`);
});
