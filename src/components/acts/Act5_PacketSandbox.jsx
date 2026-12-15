import LiveNetworkBenchmark from '../common/LiveNetworkBenchmark';
import StatisticalRegressionLab from '../common/StatisticalRegressionLab';
import MasterAnalyticsReport from '../common/MasterAnalyticsReport';
import EconomicShockwaveSimulator from "../common/EconomicShockwaveSimulator";
import React, { useState, useEffect } from "react";
import { SANDBOX_CITIES } from "../../data/sandboxCitiesData";
import {
  calculateSubseaPacketRoute,
  SPEED_OF_LIGHT_IN_GLASS_KM_S
} from "../../utils/fiberOpticMath";
import {
  Send,
  Cable,
  Clock,
  Layers,
  ShieldAlert,
  ExternalLink,
  Play,
  Satellite
} from "lucide-react";

export default function Act5_PacketSandbox({ onRouteChange }) {
  const [fromCity, setFromCity] = useState("nyc");
  const [toCity, setToCity] = useState("tok");
  const [raceKey, setRaceKey] = useState(0);

  const routeData = calculateSubseaPacketRoute(fromCity, toCity);

  useEffect(() => {
    if (onRouteChange) {
      onRouteChange(routeData);
    }
    setRaceKey((k) => k + 1);
  }, [fromCity, toCity]);

  const handleSwap = () => {
    setFromCity(toCity);
    setToCity(fromCity);
  };

  // Generate realistic bathymetric depth profile points for the SVG cross-section
  const profilePoints = [
    { x: 0, depth: 15 },
    { x: 8, depth: 180 }, // Continental shelf
    { x: 18, depth: Math.round(routeData.maxDepthMeters * 0.65) },
    { x: 35, depth: Math.round(routeData.maxDepthMeters * 0.82) },
    { x: 52, depth: routeData.maxDepthMeters }, // Deepest trench point
    { x: 70, depth: Math.round(routeData.maxDepthMeters * 0.75) },
    { x: 85, depth: Math.round(routeData.maxDepthMeters * 0.55) },
    { x: 93, depth: 190 }, // Destination shelf
    { x: 100, depth: 15 }
  ];

  const svgW = 700;
  const svgH = 170;
  const maxD = Math.max(6000, routeData.maxDepthMeters * 1.1);

  const coords = profilePoints.map((p) => ({
    cx: 40 + (p.x / 100) * (svgW - 80),
    cy: 24 + (p.depth / maxD) * (svgH - 48),
    depth: p.depth
  }));

  const cablePath = coords.map((c, i) => `${i === 0 ? "M" : "L"} ${c.cx} ${c.cy}`).join(" ");
  const seabedAreaPath = `${cablePath} L ${coords[coords.length - 1].cx} ${svgH} L ${coords[0].cx} ${svgH} Z`;

  return (
    <section data-act="5" className="relative z-10 max-w-5xl mx-auto px-4 py-28">
      <div className="glass-panel rounded-3xl p-6 md:p-10 border border-laser-cyan/30 shadow-2xl space-y-8">
        {/* Sandbox Header */}
        <div className="space-y-2">
          <span className="font-mono text-xs uppercase tracking-widest text-laser-cyan flex items-center gap-2">
            <Send className="w-3.5 h-3.5" /> Act V • Interactive Global Packet Tracer
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
            Trace Your Own Data Across the Ocean Floor
          </h2>
          <p className="text-slate-300 text-sm md:text-base max-w-2xl">
            Select any two global hubs below. Inspect the bathymetric ocean trench profile, count
            the undersea optical laser amplifiers, and watch a live speed race between subsea glass
            and space satellites.
          </p>
        </div>

        {/* City Route Selector Controls */}
        <div className="grid grid-cols-1 md:grid-cols-7 gap-4 items-center bg-abyss-950/90 p-5 rounded-2xl border border-slate-800">
          <div className="md:col-span-3 space-y-1.5">
            <label className="text-[11px] font-mono uppercase text-slate-400">
              Origin Landing Station
            </label>
            <select
              value={fromCity}
              onChange={(e) => setFromCity(e.target.value)}
              className="w-full bg-abyss-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white font-medium focus:outline-none focus:border-laser-cyan"
            >
              {SANDBOX_CITIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.country})
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-1 flex justify-center pt-4">
            <button
              onClick={handleSwap}
              className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-laser-cyan/20 text-laser-cyan border border-slate-700 text-xs font-mono transition"
              title="Swap Origin & Destination"
            >
              ⇄ SWAP
            </button>
          </div>

          <div className="md:col-span-3 space-y-1.5">
            <label className="text-[11px] font-mono uppercase text-slate-400">
              Destination Landing Station
            </label>
            <select
              value={toCity}
              onChange={(e) => setToCity(e.target.value)}
              className="w-full bg-abyss-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white font-medium focus:outline-none focus:border-laser-cyan"
            >
              {SANDBOX_CITIES.map((c) => (
                <option key={c.id} value={c.id} disabled={c.id === fromCity}>
                  {c.name} ({c.country})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Route Telemetry Output Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-abyss-950/80 border border-laser-cyan/30">
            <div className="flex items-center gap-1.5 text-xs font-mono text-laser-cyan">
              <Clock className="w-3.5 h-3.5" /> Subsea Glass RTT
            </div>
            <div className="font-display text-3xl font-bold text-white mt-1">
              {routeData.roundTripLatencyMs}
              <span className="text-sm font-mono text-slate-400 ml-1">ms</span>
            </div>
            <div className="text-[11px] text-emerald-400 mt-1">
              {(routeData.geoSatelliteRttMs / routeData.roundTripLatencyMs).toFixed(1)}x faster
              than GEO Satellite
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-abyss-950/80 border border-slate-800">
            <div className="flex items-center gap-1.5 text-xs font-mono text-sky-300">
              <Cable className="w-3.5 h-3.5" /> Subsea Cable Distance
            </div>
            <div className="font-display text-3xl font-bold text-white mt-1">
              {routeData.lengthKm.toLocaleString()}
              <span className="text-sm font-mono text-slate-400 ml-1">km</span>
            </div>
            <div className="text-[11px] text-slate-400 mt-1">
              Light speed in silica: {SPEED_OF_LIGHT_IN_GLASS_KM_S.toLocaleString()} km/s
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-abyss-950/80 border border-slate-800">
            <div className="flex items-center gap-1.5 text-xs font-mono text-amber-400">
              <Layers className="w-3.5 h-3.5" /> Optical Repeaters
            </div>
            <div className="font-display text-3xl font-bold text-white mt-1">
              {routeData.repeatersCount}
              <span className="text-sm font-mono text-slate-400 ml-1">amps</span>
            </div>
            <div className="text-[11px] text-slate-400 mt-1">
              Erbium laser boosters every ~70 km
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-abyss-950/80 border border-slate-800">
            <div className="flex items-center gap-1.5 text-xs font-mono text-laser-crimson">
              <ShieldAlert className="w-3.5 h-3.5" /> Max Trench Depth
            </div>
            <div className="font-display text-3xl font-bold text-white mt-1">
              {routeData.maxDepthMeters.toLocaleString()}
              <span className="text-sm font-mono text-slate-400 ml-1">m</span>
            </div>
            <div className="text-[11px] text-slate-400 mt-1">
              System Capacity: {routeData.capacityTbps} Tbps
            </div>
          </div>
        </div>

        {/* NEW: Bathymetric Seabed Cross-Section Profile */}
        <div className="p-5 rounded-2xl bg-abyss-950/90 border border-slate-800 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
            <span className="text-laser-cyan uppercase">
              Bathymetric Seabed Elevation Profile ({routeData.origin.name} →{" "}
              {routeData.dest.name})
            </span>
            <span className="text-slate-400">
              Gold Dots = Erbium-Doped Optical Amplifiers ({routeData.repeatersCount} total)
            </span>
          </div>

          <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full h-auto overflow-visible">
            <defs>
              <linearGradient id="seabedGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#00f2fe" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#020611" stopOpacity="0.95" />
              </linearGradient>
            </defs>

            {/* Sea Surface Line */}
            <line
              x1="40"
              y1="20"
              x2={svgW - 40}
              y2="20"
              stroke="#38bdf8"
              strokeDasharray="3 3"
              strokeOpacity="0.5"
            />
            <text x="42" y="14" className="fill-sky-400 text-[10px] font-mono">
              0m Sea Level ({routeData.origin.id.toUpperCase()})
            </text>
            <text
              x={svgW - 42}
              y="14"
              textAnchor="end"
              className="fill-sky-400 text-[10px] font-mono"
            >
              0m Sea Level ({routeData.dest.id.toUpperCase()})
            </text>

            {/* Shaded Ocean Depth Area */}
            <path d={seabedAreaPath} fill="url(#seabedGrad)" />

            {/* Glowing Subsea Cable Contour */}
            <path d={cablePath} fill="none" stroke="#00f2fe" strokeWidth="3" />

            {/* Optical Repeater Nodes along Seabed */}
            {coords.map((c, idx) => (
              <g key={idx}>
                <circle
                  cx={c.cx}
                  cy={c.cy}
                  r={idx === 4 ? "5.5" : "3.5"}
                  fill={idx === 4 ? "#ff2a5f" : "#ff9a00"}
                />
                {idx === 4 && (
                  <text
                    x={c.cx}
                    y={c.cy - 10}
                    textAnchor="middle"
                    className="fill-laser-crimson text-[10px] font-mono font-bold"
                  >
                    Max Depth: -{routeData.maxDepthMeters}m
                  </text>
                )}
              </g>
            ))}
          </svg>
        </div>

        {/* NEW: Live Photon vs. Satellite Latency Race */}
        <div className="p-5 rounded-2xl bg-abyss-950/90 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div className="text-xs font-mono uppercase text-slate-300">
              Live Signal Race: Subsea Optical Glass vs. Geostationary Satellite (35,786 km Orbit)
            </div>
            <button
              onClick={() => setRaceKey((k) => k + 1)}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-laser-cyan/15 border border-laser-cyan/40 text-laser-cyan text-xs font-mono hover:bg-laser-cyan/25 transition"
            >
              <Play className="w-3 h-3" /> Replay Race
            </button>
          </div>

          <div key={raceKey} className="space-y-3">
            {/* Subsea Fiber Bar */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-laser-cyan flex items-center gap-1.5">
                  <Cable className="w-3.5 h-3.5" /> Subsea Silica Fiber ({routeData.cableSystem})
                </span>
                <span className="text-white font-bold">{routeData.roundTripLatencyMs} ms RTT</span>
              </div>
              <div className="h-3 w-full bg-slate-900 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-laser-cyan to-blue-400 rounded-full transition-all"
                  style={{
                    width: "100%",
                    animation: `raceFill ${Math.max(
                      0.35,
                      routeData.roundTripLatencyMs / 180
                    )}s cubic-bezier(0.16, 1, 0.3, 1) forwards`
                  }}
                />
              </div>
            </div>

            {/* Satellite Bar */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-amber-400 flex items-center gap-1.5">
                  <Satellite className="w-3.5 h-3.5" /> Geostationary Space Satellite
                </span>
                <span className="text-amber-400 font-bold">{routeData.geoSatelliteRttMs} ms RTT</span>
              </div>
              <div className="h-3 w-full bg-slate-900 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-500 to-laser-crimson rounded-full transition-all"
                  style={{
                    width: "100%",
                    animation: "raceFill 3.2s linear forwards"
                  }}
                />
              </div>
            </div>
          </div>

          <style>{`
            @keyframes raceFill {
              0% { width: 0%; }
              100% { width: 100%; }
            }
          `}</style>
        </div>

        {/* Primary Cable System Details */}
        <div className="p-5 rounded-2xl bg-abyss-950/90 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-mono text-laser-cyan uppercase">
              Assigned Submarine Cable System ({routeData.rfsYear})
            </div>
            <div className="font-display text-xl font-bold text-white">
              {routeData.cableSystem}
            </div>
            <div className="text-xs text-slate-400">
              Consortium Owners: <span className="text-slate-200">{routeData.owners}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {routeData.chokepointsPassed.map((cp) => (
              <span
                key={cp}
                className="px-3 py-1 rounded-full text-xs font-mono bg-laser-crimson/15 text-laser-crimson border border-laser-crimson/30"
              >
                ⚠️ {cp}
              </span>
            ))}
          </div>
        </div>

        {/* Contest Methodology & Data Attribution Footer */}
        <EconomicShockwaveSimulator />

        <footer className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400 font-mono">
          <div>
            Built for the <strong className="text-white">Student Data Scrollytelling Contest</strong>.
            Data Sources: TeleGeography Submarine Cable Map API, USGS/GEBCO Bathymetry, Cloudflare
            Radar & IODA Outage Telemetry.
          </div>
          <a
            href="https://github.com/telegeography/www.submarinecablemap.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-laser-cyan hover:underline shrink-0"
          >
            <span>TeleGeography Open Dataset</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </footer>
      </div>
          {/* Master Intelligence & Analytics Dashboard */}
      <LiveNetworkBenchmark />

      <StatisticalRegressionLab />

      <MasterAnalyticsReport />
    </section>
  );
}