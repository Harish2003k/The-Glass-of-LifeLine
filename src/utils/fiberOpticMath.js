// Haversine & optical glass latency calculators
import { SANDBOX_CITIES, SUBMARINE_CABLE_ROUTES } from "../data/sandboxCitiesData";

// Speed of light in vacuum = 299,792 km/s
// Refractive index of GeO2-doped silica optical fiber core (n ≈ 1.4682)
export const SPEED_OF_LIGHT_IN_GLASS_KM_S = 204190;
export const GEO_SATELLITE_ALTITUDE_KM = 35786;

/**
 * Calculates hydrostatic pressure at a given ocean depth in meters.
 * Increases by ~1 atmosphere every 10.06 meters of seawater.
 */
export function calculateOceanTelemetry(depthMeters) {
  const clampedDepth = Math.max(0, Math.min(11000, depthMeters));
  const atmospheres = +(1 + clampedDepth / 10.06).toFixed(1);
  const psi = Math.round(atmospheres * 14.696);

  // Thermocline temperature curve approximation
  let tempC = 18.5;
  if (clampedDepth > 0 && clampedDepth <= 200) {
    tempC = 18.5 - (clampedDepth / 200) * 7.5;
  } else if (clampedDepth <= 1000) {
    tempC = 11.0 - ((clampedDepth - 200) / 800) * 7.0;
  } else if (clampedDepth <= 4000) {
    tempC = 4.0 - ((clampedDepth - 1000) / 3000) * 2.2;
  } else {
    tempC = 1.8 - ((clampedDepth - 4000) / 7000) * 0.9;
  }

  return {
    depthMeters: Math.round(clampedDepth),
    depthFeet: Math.round(clampedDepth * 3.28084),
    atmospheres,
    psi,
    temperatureC: +tempC.toFixed(1)
  };
}

/**
 * Great-circle Haversine distance between two lat/lng points in km
 */
export function getHaversineDistanceKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

/**
 * Finds the best submarine cable route (or synthesizes a realistic multi-hop path)
 * between any two selected cities in Act 5.
 */
export function calculateSubseaPacketRoute(fromCityId, toCityId) {
  const origin = SANDBOX_CITIES.find((c) => c.id === fromCityId) || SANDBOX_CITIES[0];
  const dest = SANDBOX_CITIES.find((c) => c.id === toCityId) || SANDBOX_CITIES[1];

  // Check if a curated direct cable route exists
  const directMatch = SUBMARINE_CABLE_ROUTES.find(
    (r) =>
      (r.from === fromCityId && r.to === toCityId) ||
      (r.from === toCityId && r.to === fromCityId)
  );

  if (directMatch) {
    const waypoints =
      directMatch.from === fromCityId
        ? directMatch.waypoints
        : [...directMatch.waypoints].reverse();
    const oneWayLatencyMs = +(
      (directMatch.lengthKm / SPEED_OF_LIGHT_IN_GLASS_KM_S) * 1000 +
      directMatch.repeatersCount * 0.04
    ).toFixed(1);

    return {
      ...directMatch,
      origin,
      dest,
      waypoints,
      oneWayLatencyMs,
      roundTripLatencyMs: +(oneWayLatencyMs * 2).toFixed(1),
      geoSatelliteRttMs: 540
    };
  }

  // Synthesize realistic subsea path with seabed slack factor (1.32x great circle)
  const greatCircleKm = getHaversineDistanceKm(origin.lat, origin.lng, dest.lat, dest.lng);
  const lengthKm = Math.round(greatCircleKm * 1.32);
  const repeatersCount = Math.max(4, Math.round(lengthKm / 70));
  const oneWayLatencyMs = +(
    (lengthKm / SPEED_OF_LIGHT_IN_GLASS_KM_S) * 1000 +
    repeatersCount * 0.04
  ).toFixed(1);

  return {
    id: `${fromCityId}-${toCityId}`,
    origin,
    dest,
    cableSystem: "Multi-System Intercontinental Subsea Mesh",
    owners: "Global Consortium (Subsea Optical Backbone)",
    rfsYear: 2023,
    capacityTbps: 160,
    lengthKm,
    maxDepthMeters: 4650,
    repeatersCount,
    chokepointsPassed: ["Continental Shelf Landing", "Abyssal Plain Crossing"],
    waypoints: [
      [origin.lat, origin.lng],
      [(origin.lat + dest.lat) / 2, (origin.lng + dest.lng) / 2],
      [dest.lat, dest.lng]
    ],
    oneWayLatencyMs,
    roundTripLatencyMs: +(oneWayLatencyMs * 2).toFixed(1),
    geoSatelliteRttMs: 540
  };
}