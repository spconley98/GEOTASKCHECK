import type { LatLng } from '../types';

export const pointInPolygon = (point: LatLng, polygon: LatLng[]): boolean => {
  if (polygon.length < 3) {
    return false;
  }

  let inside = false;
  const { latitude: y, longitude: x } = point;

  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const xi = polygon[i].longitude;
    const yi = polygon[i].latitude;
    const xj = polygon[j].longitude;
    const yj = polygon[j].latitude;

    const intersect =
      yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi + Number.EPSILON) + xi;
    if (intersect) {
      inside = !inside;
    }
  }

  return inside;
};
