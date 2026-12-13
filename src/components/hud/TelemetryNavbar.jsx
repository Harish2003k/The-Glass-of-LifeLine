// Top Deep-Sea Telemetry HUD
import React from "react";
import { Compass, Gauge, Thermometer, Activity } from "lucide-react";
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

  const scrollToAct = (actId) => {
    const target = document.querySelector(`[data-act="${actId}"]`);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-abyss-950/85 backdrop-blur-md border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
        {/* Brand Identity */}
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-laser-cyan animate-ping" />
          <span className="font-display font-bold tracking-tight text-sm md:text-base text-white">
            THE GLASS LIFELINE
          </span>
          <span className="hidden lg:inline-block text-[11px] font-mono text-laser-cyan/80 px-2 py-0.5 rounded bg-laser-cyan/10 border border-laser-cyan/20">
            SUBSEA TELEMETRY v2.5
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

        {/* Live Bathymetric Sensor Readouts */}
        <div className="flex items-center gap-3 md:gap-5 font-mono text-xs">
          <div className="flex items-center gap-1.5 text-laser-cyan" title="Current Ocean Depth">
            <Compass className="w-3.5 h-3.5 shrink-0" />
            <span>{telemetry.depthMeters.toLocaleString()}m</span>
          </div>

          <div
            className="hidden sm:flex items-center gap-1.5 text-amber-400"
            title="Hydrostatic Crushing Pressure"
          >
            <Gauge className="w-3.5 h-3.5 shrink-0" />
            <span>{telemetry.atmospheres} ATM</span>
          </div>

          <div
            className="hidden md:flex items-center gap-1.5 text-sky-300"
            title="Ambient Seawater Temperature"
          >
            <Thermometer className="w-3.5 h-3.5 shrink-0" />
            <span>{telemetry.temperatureC}°C</span>
          </div>

          <SoundController depthMeters={telemetry.depthMeters} />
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
  );
}