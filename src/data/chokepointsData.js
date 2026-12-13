// Global submarine cable chokepoints & risk metrics
export const GLOBAL_CHOKEPOINTS = [
  {
    id: "bab-el-mandeb",
    name: "Bab el-Mandeb & The Red Sea",
    region: "Yemen / Djibouti / Egypt",
    coordinates: { lat: 13.5, lng: 42.8, altitude: 1.45 },
    cableCount: 16,
    globalTrafficSharePercent: 17,
    euroAsiaTrafficPercent: 90,
    avgDepthMeters: 310,
    primaryHazards: ["Geopolitical Conflict", "Dragging Ship Anchors", "Shallow Bottleneck (26 km wide)"],
    riskLevel: "CRITICAL",
    recentIncident: "Feb 2024: Bulk carrier Rubymar dragged anchor across the Red Sea floor, severing SEACOM, TGN-Eurasia, and AAE-1 simultaneously—disrupting 25% of Asia-Europe traffic.",
    keyCables: ["2Africa", "AAE-1", "SeaMeWe-5", "PEACE", "Europe India Gateway (EIG)"]
  },
  {
    id: "luzon-strait",
    name: "The Luzon Strait",
    region: "Taiwan / Philippines",
    coordinates: { lat: 20.2, lng: 121.3, altitude: 1.45 },
    cableCount: 15,
    globalTrafficSharePercent: 14,
    euroAsiaTrafficPercent: 78,
    avgDepthMeters: 2600,
    primaryHazards: ["Subsea Earthquakes", "Turbidity Landslides", "Typhoon Currents"],
    riskLevel: "CRITICAL",
    recentIncident: "2006 Hengchun Earthquake (Mag 7.0) triggered submarine mudslides at 120 km/h, snapping 8 major cables and cutting off 98% of Taiwan and Hong Kong banking and internet.",
    keyCables: ["FASTER", "PLCN", "APCN-2", "APG", "SJC (Southeast Asia-Japan)"]
  },
  {
    id: "strait-of-malacca",
    name: "Strait of Malacca & Singapore",
    region: "Malaysia / Indonesia / Singapore",
    coordinates: { lat: 2.5, lng: 101.5, altitude: 1.45 },
    cableCount: 24,
    globalTrafficSharePercent: 20,
    euroAsiaTrafficPercent: 85,
    avgDepthMeters: 55,
    primaryHazards: ["90,000 Vessels/Year", "Shallow Sandwave Migration", "Dredging Operations"],
    riskLevel: "HIGH",
    recentIncident: "One of the shallowest, most congested maritime corridors on Earth. Cables lie just 25–50 meters below supertankers, leading to frequent anchor strikes.",
    keyCables: ["SeaMeWe-4", "SeaMeWe-6", "INDIGO-West", "MIST", "APCN-2"]
  },
  {
    id: "suez-egypt-landbridge",
    name: "The Egypt Terrestrial-Subsea Bottleneck",
    region: "Zafarana to Abu Talat, Egypt",
    coordinates: { lat: 30.2, lng: 32.3, altitude: 1.35 },
    cableCount: 17,
    globalTrafficSharePercent: 18,
    euroAsiaTrafficPercent: 92,
    avgDepthMeters: 85,
    primaryHazards: ["Single Country Chokepoint", "Canal Anchor Drops", "Sabotage"],
    riskLevel: "CRITICAL",
    recentIncident: "In 2008 and 2013, divers and ship anchors off Alexandria severed 3 major cables at once, reducing internet capacity across India and the Middle East by 60%.",
    keyCables: ["TE North", "FEW (Falcon)", "IMEWE", "FLAG Europe-Asia", "Aletar"]
  },
  {
    id: "celtic-atlantic-shelf",
    name: "Celtic Sea & English Channel Approaches",
    region: "UK (Bude/Cornwall) / France",
    coordinates: { lat: 50.2, lng: -5.8, altitude: 1.35 },
    cableCount: 31,
    globalTrafficSharePercent: 28,
    euroAsiaTrafficPercent: 100, // Trans-Atlantic hub
    avgDepthMeters: 110,
    primaryHazards: ["Bottom-Trawling Fishing Fleets", "Submarine Espionage", "Tidal Scour"],
    riskLevel: "HIGH",
    recentIncident: "Small Cornish beach towns like Bude (pop. 10,000) quietly serve as the landing point for cables carrying trillions of dollars between Wall Street and London.",
    keyCables: ["Grace Hopper", "Amitie", "TAT-14", "Apollo", "EXA Express"]
  }
];