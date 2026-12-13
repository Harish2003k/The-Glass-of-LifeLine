// Ocean depth zones dataset (0m to 11,000m)
export const OCEAN_ZONES = [
  {
    id: "orbital",
    name: "Low Earth Orbit (The Myth)",
    depthRange: [0, 0],
    displayDepth: "550 km Above Sea",
    lightPenetration: "100% Solar Irradiance",
    temperature: "-150°C to +120°C",
    pressureAtm: 0,
    trafficShare: "0.4%",
    color: "#38bdf8",
    headline: "Everyone looks up at the sky when they think of 'The Cloud.'",
    description:
      "Satellites—including Starlink and geostationary craft—carry less than half of one percent of global internet capacity. Space is too far, bandwidth is too narrow, and lasers disperse in clouds.",
    milestoneObject: "Starlink / GPS Satellite Constellation"
  },
  {
    id: "epipelagic",
    name: "Epipelagic (Sunlight Zone)",
    depthRange: [0, 200],
    displayDepth: "0m – 200m",
    lightPenetration: "100% → 1%",
    temperature: "18.5°C",
    pressureAtm: 20,
    trafficShare: "99.6%",
    color: "#0ea5e9",
    headline: "Dive beneath the waves: The Continental Shelf Danger Zone.",
    description:
      "Here in the shallow coastal waters, subsea cables are buried under 2 meters of sand using high-pressure water jets. Why? Because 70% of all cable cuts happen right here—caused by commercial fishing trawlers and dragging ship anchors.",
    milestoneObject: "Heavy Double-Armored Coastal Cable + Plough"
  },
  {
    id: "mesopelagic",
    name: "Mesopelagic (Twilight Zone)",
    depthRange: [200, 1000],
    displayDepth: "200m – 1,000m",
    lightPenetration: "< 1% (Fading Blue)",
    temperature: "5.2°C",
    pressureAtm: 100,
    trafficShare: "99.6%",
    color: "#0284c7",
    headline: "1,000 Meters Down: Where Sunlight Dies and Sharks Bite.",
    description:
      "At 500 meters, biological curiosity turns hazardous. Deep-water sharks (like crocodile sharks) are drawn to the electromagnetic fields pulsing from the 10,000-volt copper power tube inside the cables, leaving teeth embedded in the polyethylene.",
    milestoneObject: "Deep-Sea Optical Repeaters (Every 70 km)"
  },
  {
    id: "bathypelagic",
    name: "Bathypelagic (Midnight Zone)",
    depthRange: [1000, 4000],
    displayDepth: "1,000m – 4,000m",
    lightPenetration: "0% (Pitch Black)",
    temperature: "2.1°C",
    pressureAtm: 400,
    trafficShare: "99.6%",
    color: "#1e3a8a",
    headline: "3,800 Meters: Average Depth of the Global Internet.",
    description:
      "Past the depth of the Titanic wreck (3,800m), crushing pressure reaches 5,800 PSI. Paradoxically, cables here don't need thick armor—fishing nets can't reach them. They shrink to the diameter of a 17mm garden hose, laid directly onto the soft abyssal mud.",
    milestoneObject: "RMS Titanic Wreck Depth (3,800m)"
  },
  {
    id: "abyssopelagic",
    name: "Abyssopelagic (The Abyssal Plain)",
    depthRange: [4000, 6000],
    displayDepth: "4,000m – 6,000m",
    lightPenetration: "0% (Bioluminescence Only)",
    temperature: "1.2°C",
    pressureAtm: 600,
    trafficShare: "99.6%",
    color: "#091534",
    headline: "5,500 Meters: Across Unmapped Underwater Mountains.",
    description:
      "Only 26% of the Earth's ocean floor has been mapped at high resolution. Cable-laying ships must thread hair-thin glass across abyssal plains, dodging hydrothermal vents, volcanic seamounts, and tectonic fault lines.",
    milestoneObject: "Trans-Atlantic MAREA Cable (400 Terabits/sec)"
  },
  {
    id: "hadalpelagic",
    name: "Hadalpelagic (Subduction Trenches)",
    depthRange: [6000, 11000],
    displayDepth: "6,000m – 8,000m+",
    lightPenetration: "0% (Absolute Void)",
    temperature: "0.9°C",
    pressureAtm: 850,
    trafficShare: "99.6%",
    color: "#020611",
    headline: "8,000 Meters: The Deepest Glass Lifelines on Earth.",
    description:
      "Crossing the Japan and Mariana trenches, cables endure pressures equivalent to 800 atmospheres—like balancing an elephant on a postage stamp. Yet inside, pure laser light races at 204,190 km per second.",
    milestoneObject: "Japan Trench Ultra-Deep Cable Crossing"
  }
];