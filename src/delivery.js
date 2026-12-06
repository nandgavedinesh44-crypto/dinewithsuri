// COCSIT College, OpenStreetMap way 438535864; the agreed delivery centre.
export const centre = [18.4132708, 76.5683520];
export function distanceKm(lat, lng) {
  const rad = n => n * Math.PI / 180;
  const dlat = rad(lat - centre[0]), dlng = rad(lng - centre[1]);
  const a = Math.sin(dlat/2)**2 + Math.cos(rad(centre[0])) * Math.cos(rad(lat)) * Math.sin(dlng/2)**2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
}
export function validPoint(lat, lng) {
  return typeof lat === 'number' && typeof lng === 'number' && Number.isFinite(lat) && Number.isFinite(lng) && Math.abs(lat)<=90 && Math.abs(lng)<=180;
}
export const statuses = ['submitted','confirmed','preparing','out_for_delivery','delivered','cancelled'];
