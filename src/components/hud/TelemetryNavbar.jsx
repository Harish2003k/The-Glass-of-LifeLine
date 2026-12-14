import React, { useState, useEffect } from "react";
import {
  Compass,
  Gauge,
  Thermometer,
  BookOpen,
  X,
  Database,
  Cpu,
  Activity,
  Waves,
  ExternalLink
} from "lucide-react";
import SoundController from "./SoundController";

const ACT_LABELS = [
  { id: 0, label: "00. Surface" },
  { id: 1, label: "01. The Dive" },
  { id: 2, label: "02. Anatomy" },
  { id: 3, label: "03. Chokepoints" },
  { id: 4, label: "04. Blackout" },
  { id: 5, label: "05. Sandbox" }
];

export default function TelemetryNavbar({ scrollState }) {
  const { globalProgress, activeAct, telemetry } = scrollState;
  const [showMethodology, setShowMethodology] = useState(false);

  const scrollToAct = (actId) => {
    const target = document.querySelector(`[data-act="${actId}"]`);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Close modal when user presses ESC key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setShowMethodology(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 bg-abyss-950/85 backdrop-blur-md border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between gap-3">
          {/* Brand Identity */}
          <div className="flex items-center gap-2.5">
            <div className="w-2.5 h-2.5 rounded-full bg-laser-cyan animate-ping" />
            <span className="font-display font-bold tracking-tight text-sm md:text-base text-white">
              THE GLASS LIFELINE
            </span>
          </div>

          {/* Interactive Chapter Navigation */}
          <nav className="hidden xl:flex items-center gap-1">
            {ACT_LABELS.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToAct(item.id)}
                className={`px-2.5 py-1 rounded text-xs font-mono transition-all ${
                  activeAct === item.id
                    ? "bg-laser-cyan/15 text-laser-cyan border border-laser-cyan/40 font-semibold"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Live Bathymetric Sensor Readouts + Methodology Trigger */}
          <div className="flex items-center gap-3 md:gap-4 font-mono text-xs">
            <div className="flex items-center gap-1 text-laser-cyan" title="Current Ocean Depth">
              <Compass className="w-3.5 h-3.5 shrink-0" />
              <span>{telemetry.depthMeters.toLocaleString()}m</span>
            </div>

            <div
              className="hidden sm:flex items-center gap-1 text-amber-400"
              title="Hydrostatic Crushing Pressure"
            >
              <Gauge className="w-3.5 h-3.5 shrink-0" />
              <span>{telemetry.atmospheres} ATM</span>
            </div>

            <div
              className="hidden md:flex items-center gap-1 text-sky-300"
              title="Ambient Seawater Temperature"
            >
              <Thermometer className="w-3.5 h-3.5 shrink-0" />
              <span>{telemetry.temperatureC}°C</span>
            </div>

            <SoundController depthMeters={telemetry.depthMeters} />

            <button
              onClick={() => setShowMethodology(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-laser-cyan/15 hover:bg-laser-cyan/25 text-laser-cyan border border-laser-cyan/40 transition shadow-[0_0_12px_rgba(0,242,254,0.2)]"
              title="View Data Sources & Physics Methodology"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Data & Methods</span>
            </button>
          </div>
        </div>

        {/* Laser Fiber Progress Bar */}
        <div className="w-full h-[2px] bg-slate-900 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-laser-cyan via-laser-blue to-laser-crimson transition-all duration-150"
            style={{ width: `${(globalProgress * 100).toFixed(1)}%` }}
          />
        </div>
      </header>

      {/* Judge's Data & Methodology Modal */}
      {showMethodology && (
        <div
          onClick={() => setShowMethodology(false)}
          className="fixed inset-0 z-50 bg-abyss-950/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="glass-panel max-w-2xl w-full rounded-3xl p-6 md:p-8 border border-laser-cyan/40 space-y-6 max-h-[88vh] overflow-y-auto shadow-[0_0_50px_rgba(0,0,0,0.9)]"
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-laser-cyan">
                  Contest Documentation & Scientific Methodology
                </span>
                <h3 className="font-display text-2xl font-bold text-white mt-1">
                  Data Sources, Physics & Calculations
                </h3>
              </div>
              <button
                onClick={() => setShowMethodology(false)}
                className="p-2 rounded-full bg-slate-800/90 text-slate-300 hover:text-white hover:bg-laser-crimson/30 transition"
                title="Close (Esc)"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Methodology Cards */}
            <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
              {/* 1. Geospatial Data */}
              <div className="p-4 rounded-2xl bg-abyss-950/90 border border-slate-800 space-y-1.5">
                <h4 className="font-mono text-xs uppercase text-laser-cyan flex items-center gap-2">
                  <Database className="w-4 h-4" /> 1. Geospatial & Submarine Cable Datasets
                </h4>
                <p>
                  Global submarine cable routes, coastal landing stations, Ready-for-Service (RFS)
                  dates, and consortium ownership records are sourced from{" "}
                  <strong className="text-white">
                    TeleGeography’s Submarine Cable Map Open GeoJSON API
                  </strong>{" "}
                  and cross-referenced with International Telecommunication Union (ITU) filings.
                </p>
              </div>

              {/* 2. Optical Physics */}
              <div className="p-4 rounded-2xl bg-abyss-950/90 border border-slate-800 space-y-2">
                <h4 className="font-mono text-xs uppercase text-amber-400 flex items-center gap-2">
                  <Cpu className="w-4 h-4" /> 2. Optical Glass Speed & Latency Equations
                </h4>
                <p>
                  Unlike light in a vacuum (<code className="text-white">c = 299,792 km/s</code>),
                  1550nm laser pulses traveling through Germanium-doped silica glass fibers (
                  <code className="text-white">GeO₂</code>, refractive index{" "}
                  <code className="text-white">n ≈ 1.4682</code>) propagate at:
                </p>
                <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-700 font-mono text-xs text-laser-cyan text-center">
                  v = c / n = 204,190 km/s &nbsp;|&nbsp; RTT = (2 × Distance × 1.32 / v) + (Repeaters
                  × 0.04ms)
                </div>
                <p className="text-xs text-slate-400">
                  Includes a 1.32× bathymetric seabed slack factor and Erbium-Doped Fiber Amplifier
                  (EDFA) spacing every 70 km.
                </p>
              </div>

              {/* 3. Outage Telemetry */}
              <div className="p-4 rounded-2xl bg-abyss-950/90 border border-slate-800 space-y-1.5">
                <h4 className="font-mono text-xs uppercase text-laser-crimson flex items-center gap-2">
                  <Activity className="w-4 h-4" /> 3. Historical Outage & BGP Telemetry
                </h4>
                <p>
                  Blackout timelines (2022 Hunga Tonga volcanic eruption, 2024 Red Sea triple cable
                  cut, and 2006 Luzon Strait earthquake) are reconstructed from{" "}
                  <strong className="text-white">Cloudflare Radar</strong>,{" "}
                  <strong className="text-white">Georgia Tech IODA</strong>, and{" "}
                  <strong className="text-white">RIPE Atlas</strong> BGP routing and latency
                  archives.
                </p>
              </div>

              {/* 4. Oceanography */}
              <div className="p-4 rounded-2xl bg-abyss-950/90 border border-slate-800 space-y-1.5">
                <h4 className="font-mono text-xs uppercase text-sky-400 flex items-center gap-2">
                  <Waves className="w-4 h-4" /> 4. Bathymetric Pressure & Thermocline Model
                </h4>
                <p>
                  Hydrostatic pressure is computed dynamically as{" "}
                  <code className="text-white">P(atm) = 1 + (Depth / 10.06m)</code> alongside
                  pelagic thermocline temperature curves modeled from NOAA and GEBCO global ocean
                  depth datasets.
                </p>
              </div>
            </div>

            {/* Footer Links & Close Button */}
            <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
              <a
                href="https://github.com/telegeography/www.submarinecablemap.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-laser-cyan hover:underline"
              >
                <span>Inspect Primary GeoJSON Repository</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <button
                onClick={() => setShowMethodology(false)}
                className="px-5 py-2 rounded-xl bg-laser-cyan text-abyss-950 font-mono text-xs font-bold uppercase tracking-wider hover:opacity-90 transition"
              >
                Close Dossier
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}