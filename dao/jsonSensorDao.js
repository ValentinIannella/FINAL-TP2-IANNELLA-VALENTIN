import { readFile, rename, writeFile } from 'node:fs/promises';

export function createJsonSensorDao(file) {
  const temporaryFile = new URL('./sensors.json.tmp', file);
  let pendingWrite = Promise.resolve();

  async function readData() {
    return JSON.parse(await readFile(file, 'utf8'));
  }

  return {
    saveReading(reading, alerta) {
      const write = pendingWrite.then(async () => {
        const data = await readData();
        const index = data.sensores.findIndex(({ id }) => id === reading.id);
        const created = index === -1;
        if (created) {
          data.sensores.push(reading);
        } else {
          data.sensores[index] = reading;
        }

        data.alertas = data.alertas.filter(({ id }) => id !== reading.id);
        if (alerta !== null) {
          data.alertas.unshift({ ...reading, alerta });
        }

        await writeFile(temporaryFile, JSON.stringify(data, null, 2) + '\n', 'utf8');
        await rename(temporaryFile, file);
        return created;
      });

      pendingWrite = write.catch(() => {});
      return write;
    },
    async listSensors() {
      return (await readData()).sensores;
    },
    async listAlerts() {
      return (await readData()).alertas;
    }
  };
}
