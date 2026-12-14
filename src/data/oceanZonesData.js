export const OCEAN_ZONES = [
  {
    id: "epipelagic",
    name: "Epipelagic Zone",
    subName: "Sunlight Zone",
    minDepth: 0,
    maxDepth: 200,
    depthMeters: "0m – 200m",
    pressureAtm: 20,
    pressureMPa: 2.0,
    tempC: "20°C to 15°C",
    lightLevel: "100% to 1%",
    cableRisk: "Extreme (Trawlers & Anchor Drags)",
    description: "The shallow continental shelf where 68% of all subsea cable faults occur due to maritime commercial activity."
  },
  {
    id: "mesopelagic",
    name: "Mesopelagic Zone",
    subName: "Twilight Zone",
    minDepth: 200,
    maxDepth: 1000,
    depthMeters: "200m – 1,000m",
    pressureAtm: 100,
    pressureMPa: 10.0,
    tempC: "15°C to 4°C",
    lightLevel: "1% to 0%",
    cableRisk: "High (Continental Slope Turbidity Currents)",
    description: "Rapidly plunging continental slopes prone to underwater landslides and submarine sediment avalanches."
  },
  {
    id: "bathypelagic",
    name: "Bathypelagic Zone",
    subName: "Midnight Zone",
    minDepth: 1000,
    maxDepth: 4000,
    depthMeters: "1,000m – 4,000m",
    pressureAtm: 400,
    pressureMPa: 40.0,
    tempC: "4°C to 2°C",
    lightLevel: "0% (Complete Darkness)",
    cableRisk: "Moderate (Deep Shark Bites & Cable Loops)",
    description: "Perpetual blackness where lightweight unarmored subsea cables rest on abyssal plains."
  },
  {
    id: "abyssopelagic",
    name: "Abyssopelagic Zone",
    subName: "Abyssal Plain",
    minDepth: 4000,
    maxDepth: 6000,
    depthMeters: "4,000m – 6,000m",
    pressureAtm: 600,
    pressureMPa: 60.0,
    tempC: "2°C to 1°C",
    lightLevel: "0%",
    cableRisk: "Low (Rare Tectonic Faults)",
    description: "Near-freezing abyssal sediments. Hydrostatic pressure exceeds 600 atmospheres."
  },
  {
    id: "hadopelagic",
    name: "Hadopelagic Zone",
    subName: "The Trenches",
    minDepth: 6000,
    maxDepth: 11000,
    depthMeters: "6,000m – 8,000m+",
    pressureAtm: 800,
    pressureMPa: 80.5,
    tempC: "1°C",
    lightLevel: "0%",
    cableRisk: "Critical Seismic (Subduction Trench Quakes)",
    description: "Extreme ocean trenches like the Mariana and Japan Trench where subducting tectonic plates can sever multiple cables simultaneously."
  }
];

export function getZoneForDepth(depth = 0) {
  const safeDepth = Math.max(0, Number(depth) || 0);
  const found = OCEAN_ZONES.find(z => safeDepth >= z.minDepth && safeDepth < z.maxDepth);
  return found || OCEAN_ZONES[OCEAN_ZONES.length - 1];
}
