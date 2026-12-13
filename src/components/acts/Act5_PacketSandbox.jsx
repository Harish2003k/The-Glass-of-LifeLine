// Act 5: Interactive 'Trace Your Packet' global sandbox
import React, { useState, useEffect } from "react";
import { SANDBOX_CITIES } from "../../data/sandboxCitiesData";
import {
  calculateSubseaPacketRoute,
  SPEED_OF_LIGHT_IN_GLASS_KM_S
} from "../../utils/fiberOpticMath";
import { Send, Cable, Clock, Layers, ShieldAlert, ExternalLink } from "lucide-react";

export default function Act5_PacketSandbox({ onRouteChange }) {
  const [fromCity, setFromCity] = useState("nyc");
  const [toCity, setToCity] = useState("lon");

  const routeData = calculateSubseaPacketRoute(fromCity, toCity);

  useEffect(() => {
    if (onRouteChange) {
      onRouteChange(routeData);
    }
  }, [fromCity, toCity]);

  const handleSwap = () => {
    setFromCity(toCity);
    setToCity(fromCity);
  };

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
            Select any two global hubs below. We will calculate the exact submarine cable corridor,
            the number of undersea optical laser amplifiers your packet passes through, and why
            subsea glass beats space satellites by over 400 milliseconds.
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
              vs. {routeData.geoSatelliteRttMs}ms via GEO Satellite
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
              <ShieldAlert className="w-3.5 h-3.5" /> Max Ocean Depth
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
    </section>
  );
}