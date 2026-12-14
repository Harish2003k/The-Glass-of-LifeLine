import React, { useState, useEffect } from "react";
import { Satellite, Cable, DollarSign, Activity } from "lucide-react";

export default function BandwidthDotMatrix() {
  const [secondsElapsed, setSecondsElapsed] = useState(0);
  const [hoveredType, setHoveredType] = useState(null); // "satellite" | "subsea" | null

  useEffect(() => {
    const start = Date.now();
    const timer = setInterval(() => {
      setSecondsElapsed((Date.now() - start) / 1000);
    }, 100);
    return () => clearInterval(timer);
  }, []);

  // Global submarine traffic ≈ 1,450 Terabits/sec (~181 Terabytes/sec)
  // Global SWIFT/financial volume ≈ $10 Trillion/day (~$115.74 Million/sec)
  const terabytesTransferred = (secondsElapsed * 181.2).toFixed(1);
  const millionsTransferred = (secondsElapsed * 115.74).toFixed(1);

  // 250 dots total -> Each dot = 0.4% of global intercontinental bandwidth
  // 1 dot = Satellites (0.4%), 249 dots = Subsea Fiber Cables (99.6%)
  const totalDots = 250;

  return (
    <div className="glass-panel rounded-3xl p-6 md:p-8 border border-laser-cyan/30 my-16 max-w-4xl mx-auto shadow-2xl space-y-6">
      {/* Live Session Telemetry Banner */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 rounded-2xl bg-abyss-950/90 border border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-laser-cyan/10 border border-laser-cyan/30 text-laser-cyan">
            <Activity className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="text-[10px] font-mono uppercase text-slate-400">
              Time on Page
            </div>
            <div className="font-mono text-xl font-bold text-white">
              {secondsElapsed.toFixed(1)}s
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-sky-500/10 border border-sky-500/30 text-sky-400">
            <Cable className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-mono uppercase text-slate-400">
              Subsea Data Transmitted Now
            </div>
            <div className="font-mono text-xl font-bold text-laser-cyan">
              {Number(terabytesTransferred).toLocaleString()} TB
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
            <DollarSign className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-mono uppercase text-slate-400">
              Subsea Financial Settlements
            </div>
            <div className="font-mono text-xl font-bold text-amber-400">
              ${Number(millionsTransferred).toLocaleString()}M
            </div>
          </div>
        </div>
      </div>

      {/* Unit Visualization Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-laser-cyan">
            Proportional Bandwidth Matrix (1 Dot = 0.4% of Global Traffic)
          </span>
          <h3 className="font-display text-2xl font-bold text-white mt-1">
            All Space Satellites Combined vs. Undersea Glass
          </h3>
        </div>

        {/* Interactive Filter Legend */}
        <div className="flex items-center gap-3 text-xs font-mono">
          <button
            onMouseEnter={() => setHoveredType("satellite")}
            onMouseLeave={() => setHoveredType(null)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-500/15 border border-amber-400/50 text-amber-300 hover:bg-amber-500/25 transition"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping" />
            <Satellite className="w-3.5 h-3.5" />
            <span>Satellites (0.4%)</span>
          </button>

          <button
            onMouseEnter={() => setHoveredType("subsea")}
            onMouseLeave={() => setHoveredType(null)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-laser-cyan/15 border border-laser-cyan/50 text-laser-cyan hover:bg-laser-cyan/25 transition"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-laser-cyan" />
            <Cable className="w-3.5 h-3.5" />
            <span>Subsea Fiber (99.6%)</span>
          </button>
        </div>
      </div>

      {/* 250-Dot Grid */}
      <div className="p-5 rounded-2xl bg-abyss-950/90 border border-slate-800/90">
        <div className="grid grid-cols-10 sm:[grid-template-columns:repeat(25,minmax(0,1fr))] gap-2 place-items-center">
          {Array.from({ length: totalDots }).map((_, i) => {
            const isSatellite = i === 0;
            const isDimmed =
              (hoveredType === "satellite" && !isSatellite) ||
              (hoveredType === "subsea" && isSatellite);

            return (
              <div
                key={i}
                title={
                  isSatellite
                    ? "0.4%: All Satellites Combined (Starlink, OneWeb, GEO)"
                    : "99.6%: Subsea Fiber-Optic Cables"
                }
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  isSatellite
                    ? "bg-amber-400 shadow-[0_0_12px_#ff9a00] scale-125 ring-2 ring-amber-300/60"
                    : "bg-laser-cyan/85 shadow-[0_0_6px_rgba(0,242,254,0.4)] hover:scale-125"
                } ${isDimmed ? "opacity-15 scale-75" : "opacity-100"}`}
              />
            );
          })}
        </div>

        <p className="text-xs font-mono text-slate-400 mt-4 text-center">
          Look closely at the top-left corner: that <strong className="text-amber-400">single amber dot</strong>{" "}
          represents every satellite in orbit. The other{" "}
          <strong className="text-laser-cyan">249 glowing cyan dots</strong> sit at the bottom of the ocean.
        </p>
      </div>
    </div>
  );
}