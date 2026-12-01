export function createDroneController(useCases) {
  return {
    recordReport(req, res) {
      res.status(200).json(useCases.recordReport(req.body));
    },
    listDrones(req, res) {
      res.json(useCases.listDrones());
    }
  };
}
