// Real-world cable severing outage latency & traffic datasets
export const HISTORICAL_OUTAGES = [
  {
    id: "tonga-2022",
    title: "2022 Hunga Tonga Volcanic Eruption",
    date: "January 15, 2022",
    location: "Kingdom of Tonga (South Pacific)",
    cause: "Submarine Pyroclastic Density Current",
    cablesSevered: 1,
    totalCablesInRegion: 1,
    repairDays: 38,
    peakTrafficLossPercent: 99.2,
    peakLatencyMs: 680, // Switched to emergency VSAT satellite
    baselineLatencyMs: 34,
    cableLengthDestroyedKm: 80,
    summary:
      "A volcanic blast 100x more powerful than Hiroshima triggered an underwater avalanche that obliterated 80 km of Tonga's sole fiber-optic cable (Tonga Cable System). An entire nation of 106,000 people went dark for 5 weeks while the repair ship CS Reliance sailed 2,500 km from Papua New Guinea.",
    timelineTelemetry: [
      { hour: -6, label: "T-6h", bandwidthPct: 100, latencyMs: 34, status: "Nominal Fiber" },
      { hour: -2, label: "T-2h", bandwidthPct: 98, latencyMs: 35, status: "Seismic Tremors" },
      { hour: 0, label: "Eruption", bandwidthPct: 1.2, latencyMs: 680, status: "CABLE SEVERED" },
      { hour: 12, label: "+12h", bandwidthPct: 0.8, latencyMs: 710, status: "Digital Blackout" },
      { hour: 48, label: "+2d", bandwidthPct: 3.5, latencyMs: 620, status: "Emergency Satellite" },
      { hour: 240, label: "+10d", bandwidthPct: 6.0, latencyMs: 550, status: "Repair Ship En Route" },
      { hour: 600, label: "+25d", bandwidthPct: 8.5, latencyMs: 490, status: "Grappling Seabed" },
      { hour: 912, label: "+38d", bandwidthPct: 100, latencyMs: 34, status: "Fiber Spliced & Restored" }
    ]
  },
  {
    id: "red-sea-2024",
    title: "2024 Red Sea Triple Cable Cut",
    date: "February 24, 2024",
    location: "Bab el-Mandeb Strait (Red Sea)",
    cause: "Stricken Cargo Ship Dragging Anchor",
    cablesSevered: 3,
    totalCablesInRegion: 16,
    repairDays: 74,
    peakTrafficLossPercent: 25.0,
    peakLatencyMs: 245,
    baselineLatencyMs: 88,
    cableLengthDestroyedKm: 14,
    summary:
      "After the bulk carrier MV Rubymar was struck and abandoned, its dragging anchor plowed across the Red Sea seabed, slicing through SEACOM, TGN-Eurasia, and AAE-1. Cloud providers had to emergency-reroute traffic all the way around the southern tip of Africa.",
    timelineTelemetry: [
      { hour: -6, label: "T-6h", bandwidthPct: 100, latencyMs: 88, status: "Nominal Routing" },
      { hour: -2, label: "T-2h", bandwidthPct: 100, latencyMs: 89, status: "Anchor Dragging" },
      { hour: 0, label: "Impact", bandwidthPct: 75.0, latencyMs: 245, status: "3 CABLES SEVERED" },
      { hour: 6, label: "+6h", bandwidthPct: 77.5, latencyMs: 210, status: "BGP Storm / Packet Loss" },
      { hour: 24, label: "+1d", bandwidthPct: 84.0, latencyMs: 175, status: "Rerouted via Cape of Good Hope" },
      { hour: 168, label: "+7d", bandwidthPct: 88.0, latencyMs: 162, status: "Permit Delays in Conflict Zone" },
      { hour: 720, label: "+30d", bandwidthPct: 91.0, latencyMs: 148, status: "Repair Vessel Standby" },
      { hour: 1776, label: "+74d", bandwidthPct: 100, latencyMs: 88, status: "Full Red Sea Restoration" }
    ]
  },
  {
    id: "taiwan-2006",
    title: "2006 Luzon Strait Earthquake Cascade",
    date: "December 26, 2006",
    location: "Luzon Strait (South of Taiwan)",
    cause: "Magnitude 7.0 Submarine Landslides",
    cablesSevered: 8,
    totalCablesInRegion: 9,
    repairDays: 49,
    peakTrafficLossPercent: 94.0,
    peakLatencyMs: 490,
    baselineLatencyMs: 42,
    cableLengthDestroyedKm: 110,
    summary:
      "Submarine turbidity currents raced down a 4,000-meter undersea canyon, snapping 8 out of 9 cables linking East Asia in sequence over 6 hours. Financial markets in Seoul, Tokyo, and Hong Kong were paralyzed.",
    timelineTelemetry: [
      { hour: -6, label: "T-6h", bandwidthPct: 100, latencyMs: 42, status: "Nominal Traffic" },
      { hour: -1, label: "Quake", bandwidthPct: 62.0, latencyMs: 145, status: "3 Cables Snapped" },
      { hour: 0, label: "Mudslide", bandwidthPct: 6.0, latencyMs: 490, status: "8 OF 9 CABLES SEVERED" },
      { hour: 24, label: "+1d", bandwidthPct: 8.0, latencyMs: 460, status: "Regional Banking Halted" },
      { hour: 120, label: "+5d", bandwidthPct: 24.0, latencyMs: 320, status: "5 Cable Ships Deployed" },
      { hour: 480, label: "+20d", bandwidthPct: 58.0, latencyMs: 180, status: "Partial Splicing" },
      { hour: 840, label: "+35d", bandwidthPct: 82.0, latencyMs: 95, status: "Deep Trench Recovery" },
      { hour: 1176, label: "+49d", bandwidthPct: 100, latencyMs: 42, status: "All 8 Systems Restored" }
    ]
  }
];