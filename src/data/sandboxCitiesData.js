// Global cities and submarine cable path routing dataset
export const SANDBOX_CITIES = [
  { id: "nyc", name: "New York / Virginia Beach", country: "USA", lat: 38.8, lng: -74.5 },
  { id: "lon", name: "London / Bude", country: "United Kingdom", lat: 50.8, lng: -4.5 },
  { id: "tok", name: "Tokyo / Chikura", country: "Japan", lat: 34.9, lng: 139.9 },
  { id: "sin", name: "Singapore / Tuas", country: "Singapore", lat: 1.3, lng: 103.6 },
  { id: "mum", name: "Mumbai / Versova", country: "India", lat: 19.1, lng: 72.8 },
  { id: "mrs", name: "Marseille", country: "France", lat: 43.3, lng: 5.4 },
  { id: "syd", name: "Sydney / Botany Bay", country: "Australia", lat: -33.9, lng: 151.2 },
  { id: "for", name: "Fortaleza", country: "Brazil", lat: -3.7, lng: -38.5 }
];

export const SUBMARINE_CABLE_ROUTES = [
  {
    id: "marea-amit",
    from: "nyc",
    to: "lon",
    cableSystem: "Amitié & Grace Hopper (Trans-Atlantic)",
    owners: "Google, Meta, Microsoft, Vodafone",
    rfsYear: 2022,
    capacityTbps: 400,
    lengthKm: 6234,
    maxDepthMeters: 5120,
    repeatersCount: 89,
    chokepointsPassed: ["Celtic Continental Shelf"],
    waypoints: [
      [38.8, -74.5],
      [41.5, -55.0],
      [46.2, -32.0],
      [49.5, -14.0],
      [50.8, -4.5]
    ]
  },
  {
    id: "peace-2africa-lon-mum",
    from: "lon",
    to: "mum",
    cableSystem: "2Africa & Europe India Gateway (EIG)",
    owners: "Meta, China Mobile, Bharti Airtel, Vodafone",
    rfsYear: 2023,
    capacityTbps: 180,
    lengthKm: 9850,
    maxDepthMeters: 3650,
    repeatersCount: 140,
    chokepointsPassed: ["Strait of Gibraltar", "Suez-Egypt Corridor", "Bab el-Mandeb (Red Sea)"],
    waypoints: [
      [50.8, -4.5],
      [36.0, -5.6],
      [35.5, 18.0],
      [31.2, 32.3],
      [20.5, 38.5],
      [12.6, 43.3],
      [15.2, 58.0],
      [19.1, 72.8]
    ]
  },
  {
    id: "faster-jupiter-nyc-tok",
    from: "nyc",
    to: "tok",
    cableSystem: "US Terrestrial Fiber + FASTER / JUPITER (Trans-Pacific)",
    owners: "Google, Amazon, KDDI, Singtel",
    rfsYear: 2020,
    capacityTbps: 60,
    lengthKm: 13400,
    maxDepthMeters: 7850, // Crosses Japan Trench
    repeatersCount: 132,
    chokepointsPassed: ["Cascadia Subduction Zone", "Japan Trench (7,850m)"],
    waypoints: [
      [38.8, -74.5],
      [39.0, -100.0],
      [43.3, -124.4],
      [46.0, -155.0],
      [42.0, 175.0],
      [37.5, 150.0],
      [34.9, 139.9]
    ]
  },
  {
    id: "seamewe-mum-sin",
    from: "mum",
    to: "sin",
    cableSystem: "SeaMeWe-5 & MIST (Intra-Asia)",
    owners: "Singtel, Telekom Malaysia, Tata, Orange",
    rfsYear: 2023,
    capacityTbps: 216,
    lengthKm: 4480,
    maxDepthMeters: 3900,
    repeatersCount: 64,
    chokepointsPassed: ["Strait of Malacca", "Andaman Seismic Zone"],
    waypoints: [
      [19.1, 72.8],
      [11.0, 73.5],
      [5.5, 80.5],
      [6.2, 95.0],
      [2.8, 101.0],
      [1.3, 103.6]
    ]
  },
  {
    id: "sjc-sin-tok",
    from: "sin",
    to: "tok",
    cableSystem: "Southeast Asia–Japan Cable 2 (SJC2)",
    owners: "KDDI, China Mobile, Singtel, Meta",
    rfsYear: 2024,
    capacityTbps: 144,
    lengthKm: 10500,
    maxDepthMeters: 5400,
    repeatersCount: 150,
    chokepointsPassed: ["Strait of Malacca", "South China Sea", "Luzon Strait"],
    waypoints: [
      [1.3, 103.6],
      [7.5, 109.0],
      [15.0, 116.0],
      [20.2, 121.5],
      [27.0, 130.0],
      [34.9, 139.9]
    ]
  },
  {
    id: "indigo-sin-syd",
    from: "sin",
    to: "syd",
    cableSystem: "INDIGO-West & Australia-Singapore Cable (ASC)",
    owners: "Google, AARNet, Indosat, Telstra",
    rfsYear: 2019,
    capacityTbps: 36,
    lengthKm: 9200,
    maxDepthMeters: 6200, // Sunda Trench
    repeatersCount: 128,
    chokepointsPassed: ["Sunda Strait", "Java Trench"],
    waypoints: [
      [1.3, 103.6],
      [-6.0, 105.5],
      [-18.0, 110.0],
      [-31.9, 115.8],
      [-37.5, 130.0],
      [-39.0, 145.0],
      [-33.9, 151.2]
    ]
  },
  {
    id: "ellalink-mrs-for",
    from: "mrs",
    to: "for",
    cableSystem: "EllaLink (Europe–South America Direct)",
    owners: "EllaLink, EMACOM",
    rfsYear: 2021,
    capacityTbps: 100,
    lengthKm: 6200,
    maxDepthMeters: 4850,
    repeatersCount: 88,
    chokepointsPassed: ["Strait of Gibraltar", "Mid-Atlantic Ridge"],
    waypoints: [
      [43.3, 5.4],
      [36.0, -5.5],
      [32.6, -16.9],
      [16.8, -25.0],
      [4.0, -32.0],
      [-3.7, -38.5]
    ]
  }
];