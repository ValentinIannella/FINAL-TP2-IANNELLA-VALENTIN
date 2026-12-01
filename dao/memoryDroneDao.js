export function createMemoryDroneDao() {
  const drones = new Map();

  return {
    save(drone) {
      drones.set(drone.id, drone);
    },
    list() {
      return [...drones.values()];
    }
  };
}
