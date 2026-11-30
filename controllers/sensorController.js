export function createSensorController(useCases) {
  return {
    async recordReading(req, res) {
      const result = await useCases.recordReading(req.body);
      res.status(result.created ? 201 : 200).json(result.reading);
    },
    async listSensors(req, res) {
      res.json(await useCases.listSensors());
    },
    async listAlerts(req, res) {
      res.json(await useCases.listAlerts());
    }
  };
}
