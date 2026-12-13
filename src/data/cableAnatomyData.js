// 8-layer submarine cable specification dataset
export const CABLE_LAYERS = [
  {
    layerNumber: 1,
    id: "polyethylene",
    name: "High-Density Polyethylene (HDPE) Jacket",
    outerDiameterMm: 69.0,
    thicknessMm: 4.5,
    color: "#1e293b",
    emissive: "#000000",
    material: "Extruded Black/Orange Polymer",
    role: "Corrosion & Abrasion Shield",
    fact: "Provides the first line of defense against saltwater corrosion and rocky seabed friction for a 25-year design lifespan."
  },
  {
    layerNumber: 2,
    id: "mylar",
    name: "Bitumen-Soaked Nylon & Mylar Tape",
    outerDiameterMm: 60.0,
    thicknessMm: 3.0,
    color: "#334155",
    emissive: "#000000",
    material: "Polyester Resin Bedding",
    role: "Cushioning & Binding Layer",
    fact: "Prevents the heavy steel armor wires from cutting into the inner core when the cable bends over undersea cliffs."
  },
  {
    layerNumber: 3,
    id: "steel_armor",
    name: "Galvanized Stranded Steel Armor Wires",
    outerDiameterMm: 54.0,
    thicknessMm: 8.5,
    color: "#94a3b8",
    emissive: "#0f172a",
    material: "High-Tensile Carbon Steel (190 kg/mm²)",
    role: "Anchor & Trawler Protection",
    fact: "Used in shallow waters (<1,500m). Can withstand over 40 tons of pulling tension without snapping the delicate glass inside."
  },
  {
    layerNumber: 4,
    id: "aluminum_barrier",
    name: "Hermetic Aluminum Water Barrier",
    outerDiameterMm: 37.0,
    thicknessMm: 3.5,
    color: "#cbd5e1",
    emissive: "#000000",
    material: "Laminated Aluminum Sheath",
    role: "Hydrogen Ingress Blocker",
    fact: "At 500 atmospheres of pressure, wandering hydrogen molecules can seep into glass and darken optical signals ('hydrogen darkening')."
  },
  {
    layerNumber: 5,
    id: "polycarbonate",
    name: "Polycarbonate Insulating Casing",
    outerDiameterMm: 30.0,
    thicknessMm: 4.5,
    color: "#e2e8f0",
    emissive: "#000000",
    material: "Dielectric Thermoplastic",
    role: "High-Voltage Electrical Insulation",
    fact: "Isolates the surrounding seawater from the lethal 10,000-volt direct current flowing right beneath it."
  },
  {
    layerNumber: 6,
    id: "copper_tube",
    name: "Oxygen-Free Copper Power Conductor",
    outerDiameterMm: 21.0,
    thicknessMm: 4.0,
    color: "#f59e0b",
    emissive: "#78350f",
    material: "Seam-Welded Pure Copper Tube",
    role: "Powers Optical Amplifiers Across Oceans",
    fact: "Carries up to 10,000V DC from shore stations to power Erbium-Doped Fiber Amplifiers (repeaters) every 70 km across the ocean."
  },
  {
    layerNumber: 7,
    id: "petroleum_jelly",
    name: "Thixotropic Water-Blocking Gel",
    outerDiameterMm: 13.0,
    thicknessMm: 4.0,
    color: "#38bdf8",
    emissive: "#0369a1",
    material: "Hydrophobic Silicon/Petroleum Compound",
    role: "Pressure Buffer & Micro-Bend Prevention",
    fact: "Suspends the optical fibers weightlessly so hydrostatic crushing pressure is distributed evenly without bending the glass."
  },
  {
    layerNumber: 8,
    id: "optical_fibers",
    name: "Ultra-Pure Silica Glass Fibers (8 to 24 Pairs)",
    outerDiameterMm: 5.0,
    thicknessMm: 5.0,
    color: "#00f2fe",
    emissive: "#00f2fe",
    material: "Germanium-Doped Silica Glass (125 µm)",
    role: "Carries 99% of Global Civilization's Data",
    fact: "Each strand is as thin as a human hair (125 microns). Transparent enough that if the ocean were this pure, you could see the bottom of the Mariana Trench from the surface."
  }
];

export const CABLE_COMPARISON_METRICS = {
  deepSeaDiameterMm: 17,
  gardenHoseDiameterMm: 19,
  armoredShoreDiameterMm: 69,
  maxCapacityTbps: 400, // MAREA / Amitie class
  singleFiberThicknessMicrons: 125,
  humanHairThicknessMicrons: 100,
  repeaterIntervalKm: 70,
  designLifespanYears: 25,
  financialVolumePerDayTrillions: 10.0 // $10 Trillion SWIFT/CLS daily transactions
};