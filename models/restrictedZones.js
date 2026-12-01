export const restrictedZones = [
  { idZona: 'Z01', nombre: 'Helipuerto', latitud: -34.6037, longitud: -58.3816, alturaMaxima: 150 },
  { idZona: 'Z02', nombre: 'Hospital', latitud: -34.6060, longitud: -58.3850, alturaMaxima: 100 },
  { idZona: 'Z03', nombre: 'Central eléctrica', latitud: -34.6095, longitud: -58.3920, alturaMaxima: 120 },
  { idZona: 'Z04', nombre: 'Predio de seguridad', latitud: -34.5982, longitud: -58.3731, alturaMaxima: 80 }
];

function distanceInMeters(origin, destination) {
  const radians = Math.PI / 180;
  const earthRadius = 6371000;
  const dLat = (destination.latitud - origin.latitud) * radians;
  const dLon = (destination.longitud - origin.longitud) * radians;
  const a = Math.sin(dLat / 2) ** 2 +
    Math.cos(origin.latitud * radians) * Math.cos(destination.latitud * radians) *
    Math.sin(dLon / 2) ** 2;
  const fraction = Math.min(1, Math.max(0, a));

  return 2 * earthRadius * Math.atan2(Math.sqrt(fraction), Math.sqrt(1 - fraction));
}

export function findNearestAlert(drone, zones) {
  let alerta = null;

  for (const zone of zones) {
    const distanciaGPS = distanceInMeters(drone, zone);
    if (distanciaGPS < 120 && drone.altura < zone.alturaMaxima &&
        (alerta === null || distanciaGPS < alerta.distanciaGPS)) {
      alerta = { idZona: zone.idZona, nombre: zone.nombre, distanciaGPS, altura: drone.altura };
    }
  }

  return alerta;
}
