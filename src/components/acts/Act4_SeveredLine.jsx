import MonteCarloSimulator from '../common/MonteCarloSimulator';
import SubseaIntelligenceLab from "../common/SubseaIntelligenceLab";
import React, { useState } from "react";
import { HISTORICAL_OUTAGES } from "../../data/outageHistoryData";
import FaultCausesAndRepair from "../common/FaultCausesAndRepair";
import { Anchor, RefreshCw, WifiOff, AlertOctagon, Activity } from "lucide-react";

export default function Act4_SeveredLine() {
  const [selectedOutageId, setSelectedOutageId] = useState(HISTORICAL_OUTAGES[0].id);
  const [anchorDropped, setAnchorDropped] = useState(false);

  const activeOutage =
    HISTORICAL_OUTAGES.find((o) => o.id === selectedOutageId) || HISTORICAL_OUTAGES[0];

  const chartW = 680;
  const chartH = 240;
  const padX = 48;
  const padY = 28;

  const points = activeOutage.timelineTelemetry;

  const bandwidthCoords = points.map((pt, i) => {
    const x = padX + (i / (points.length - 1)) * (chartW - padX * 2);
    const y = padY + ((100 - pt.bandwidthPct) / 100) * (chartH - padY * 2);
    return { x, y, ...pt };
  });

  const maxLatency = 750;
  const latencyCoords = points.map((pt, i) => {
    const x = padX + (i / (points.length - 1)) * (chartW - padX * 2);
    const y = padY + ((maxLatency - pt.latencyMs) / maxLatency) * (chartH - padY * 2);
    return { x, y, ...pt };
  });

  const bwPath = bandwidthCoords.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
  const latPath = latencyCoords.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");

  return (
    <section data-act="4" className="relative z-10 max-w-5xl mx-auto px-4 py-28">
      <div className="glass-panel rounded-3xl p-6 md:p-10 border border-slate-800/90 shadow-2xl space-y-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-laser-crimson flex items-center gap-2">
              <AlertOctagon className="w-4 h-4" /> Act IV • Anatomy of a Digital Blackout
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mt-2">
              What Happens the Millisecond a Cable Snaps?
            </h2>
          </div>

          {/* Interactive Anchor Drop Simulator Button */}
          <button
            onClick={() => setAnchorDropped(!anchorDropped)}
            className={`px-4 py-2.5 rounded-xl font-mono text-xs uppercase tracking-wider flex items-center gap-2 transition-all border ${
              anchorDropped
                ? "bg-emerald-500/20 border-emerald-400 text-emerald-300"
                : "bg-laser-crimson/20 border-laser-crimson text-laser-crimson hover:bg-laser-crimson/30 shadow-[0_0_20px_rgba(255,42,95,0.3)]"
            }`}
          >
            {anchorDropped ? (
              <>
                <RefreshCw className="w-4 h-4" /> Splice & Restore Fiber
              </>
            ) : (
              <>
                <Anchor className="w-4 h-4" /> Simulate Anchor Strike
              </>
            )}
          </button>
        </div>

        {/* Interactive Live Fiber Beam Visualizer */}
        <div className="p-5 rounded-2xl bg-abyss-950/90 border border-slate-800/80 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-slate-400">
              OPTICAL CORE STATUS:{" "}
              <strong className={anchorDropped ? "text-laser-crimson" : "text-laser-cyan"}>
                {anchorDropped
                  ? "CRITICAL FAULT — LASER BEAM INTERRUPTED (10,000V GROUND SHORT)"
                  : "NOMINAL — 1,550nm LASER PULSE ACTIVE (400 Tbps)"}
              </strong>
            </span>
            <span className="text-slate-400">
              BGP REROUTE:{" "}
              <strong className={anchorDropped ? "text-amber-400" : "text-emerald-400"}>
                {anchorDropped ? "+380ms LATENCY SPIKE" : "OPTIMAL (34ms)"}
              </strong>
            </span>
          </div>

          <div className="relative h-10 w-full bg-slate-900 rounded-lg overflow-hidden flex items-center">
            {!anchorDropped ? (
              <div className="w-full h-2 laser-line shadow-[0_0_20px_#00f2fe]" />
            ) : (
              <>
                <div className="w-[46%] h-2 bg-laser-cyan shadow-[0_0_15px_#00f2fe]" />
                <div className="w-[8%] flex flex-col items-center justify-center text-laser-crimson animate-bounce">
                  <WifiOff className="w-5 h-5" />
                </div>
                <div className="w-[46%] h-2 bg-slate-700 opacity-40" />
              </>
            )}
          </div>
        </div>

        {/* Real Historical Case Study Selector Tabs */}
        <div className="space-y-4">
          <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
            Select a Real-World Subsea Cable Disaster to Inspect Telemetry:
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {HISTORICAL_OUTAGES.map((outage) => {
              const isSelected = outage.id === selectedOutageId;
              return (
                <button
                  key={outage.id}
                  onClick={() => setSelectedOutageId(outage.id)}
                  className={`text-left p-4 rounded-xl border transition-all ${
                    isSelected
                      ? "bg-laser-cyan/15 border-laser-cyan text-white shadow-[0_0_20px_rgba(0,242,254,0.2)]"
                      : "bg-abyss-900/60 border-slate-800 text-slate-400 hover:border-slate-600 hover:text-slate-200"
                  }`}
                >
                  <div className="text-[11px] font-mono text-laser-cyan">{outage.date}</div>
                  <div className="font-display font-bold text-sm mt-0.5">{outage.title}</div>
                  <div className="text-xs text-slate-400 mt-1">
                    {outage.cablesSevered} of {outage.totalCablesInRegion} cables severed •{" "}
                    {outage.repairDays} days repair
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Outage Narrative & KPIs */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          <div className="lg:col-span-1 space-y-4">
            <h3 className="font-display text-xl font-bold text-white">{activeOutage.title}</h3>
            <p className="text-sm text-slate-300 leading-relaxed">{activeOutage.summary}</p>

            <div className="grid grid-cols-2 gap-2.5 pt-2">
              <div className="p-3 rounded-xl bg-abyss-950 border border-slate-800">
                <div className="text-[10px] font-mono text-slate-400 uppercase">Traffic Lost</div>
                <div className="font-display text-2xl font-bold text-laser-crimson">
                  -{activeOutage.peakTrafficLossPercent}%
                </div>
              </div>
              <div className="p-3 rounded-xl bg-abyss-950 border border-slate-800">
                <div className="text-[10px] font-mono text-slate-400 uppercase">Peak Latency</div>
                <div className="font-display text-2xl font-bold text-amber-400">
                  {activeOutage.peakLatencyMs}ms
                </div>
              </div>
              <div className="p-3 rounded-xl bg-abyss-950 border border-slate-800">
                <div className="text-[10px] font-mono text-slate-400 uppercase">Repair Time</div>
                <div className="font-display text-2xl font-bold text-laser-cyan">
                  {activeOutage.repairDays} Days
                </div>
              </div>
              <div className="p-3 rounded-xl bg-abyss-950 border border-slate-800">
                <div className="text-[10px] font-mono text-slate-400 uppercase">Cable Destroyed</div>
                <div className="font-display text-2xl font-bold text-white">
                  {activeOutage.cableLengthDestroyedKm} km
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Dual-Axis Telemetry SVG Chart */}
          <div className="lg:col-span-2 p-4 rounded-2xl bg-abyss-950/90 border border-slate-800/90">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs font-mono">
              <span className="flex items-center gap-1.5 text-slate-300">
                <Activity className="w-3.5 h-3.5 text-laser-cyan" /> Bandwidth Capacity vs. Ping
                Latency Timeline
              </span>
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1.5 text-laser-cyan">
                  <span className="w-3 h-1 bg-laser-cyan inline-block rounded" /> Bandwidth (%)
                </span>
                <span className="flex items-center gap-1.5 text-laser-crimson">
                  <span className="w-3 h-1 bg-laser-crimson inline-block rounded" /> Latency (ms)
                </span>
              </div>
            </div>

            <svg
              viewBox={`0 0 ${chartW} ${chartH}`}
              className="w-full h-auto overflow-visible select-none"
            >
              {[0, 25, 50, 75, 100].map((pct) => {
                const y = padY + ((100 - pct) / 100) * (chartH - padY * 2);
                return (
                  <g key={pct}>
                    <line
                      x1={padX}
                      y1={y}
                      x2={chartW - padX}
                      y2={y}
                      stroke="#1e293b"
                      strokeDasharray="4 4"
                    />
                    <text
                      x={padX - 8}
                      y={y + 4}
                      textAnchor="end"
                      className="fill-slate-500 text-[10px] font-mono"
                    >
                      {pct}%
                    </text>
                  </g>
                );
              })}

              <path d={bwPath} fill="none" stroke="#00f2fe" strokeWidth="3" />
              <path
                d={latPath}
                fill="none"
                stroke="#ff2a5f"
                strokeWidth="2.5"
                strokeDasharray="5 3"
              />

              {bandwidthCoords.map((pt, idx) => (
                <g key={idx}>
                  <circle cx={pt.x} cy={pt.y} r="4.5" fill="#00f2fe" />
                  <circle
                    cx={latencyCoords[idx].x}
                    cy={latencyCoords[idx].y}
                    r="4"
                    fill="#ff2a5f"
                  />
                  <text
                    x={pt.x}
                    y={chartH - 6}
                    textAnchor="middle"
                    className="fill-slate-400 text-[10px] font-mono"
                  >
                    {pt.label}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </div>

        {/* Empirical Fault Causes + Interactive 5-Step Cable Ship Repair Simulator */}
        <FaultCausesAndRepair />
      </div>
      {/* Subsea Intelligence & Tactile Splicing Lab */}
      <SubseaIntelligenceLab />
          {/* Monte Carlo Stochastic Simulation */}
      <MonteCarloSimulator />
    </section>
  );
}