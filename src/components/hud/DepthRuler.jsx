// Right-hand vertical bathymetric depth scale
import React from "react";

const DEPTH_MARKERS = [
  { depth: 0, label: "0m Surface" },
  { depth: 200, label: "200m Shelf" },
  { depth: 1000, label: "1,000m Midnight" },
  { depth: 3800, label: "3,800m Avg Cable" },
  { depth: 6000, label: "6,000m Abyss" },
  { depth: 8000, label: "8,000m Trench" }
];

export default function DepthRuler({ telemetry, activeAct }) {
  const maxDepth = 8000;
  const clampedRatio = Math.min(1, Math.max(0, telemetry.depthMeters / maxDepth));

  // Only prominent during the dive & subsea acts
  if (activeAct === 0) return null;

  return (
    <aside className="fixed right-4 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-end pointer-events-none select-none">
      <div className="glass-panel px-3 py-4 rounded-2xl border border-slate-800/80 flex items-center gap-3">
        {/* Zone Labels */}
        <div className="relative h-72 w-28 text-[10px] font-mono text-slate-400">
          {DEPTH_MARKERS.map((m) => {
            const topPct = (m.depth / maxDepth) * 100;
            return (
              <div
                key={m.depth}
                className="absolute right-0 -translate-y-1/2 flex items-center gap-1.5"
                style={{ top: `${topPct}%` }}
              >
                <span>{m.label}</span>
                <span className="w-2 h-[1px] bg-slate-600" />
              </div>
            );
          })}

          {/* Dynamic Submersible Depth Indicator */}
          <div
            className="absolute right-0 -translate-y-1/2 flex items-center gap-1 text-laser-cyan font-bold transition-all duration-200"
            style={{ top: `${clampedRatio * 100}%` }}
          >
            <span className="bg-abyss-950/95 px-1.5 py-0.5 rounded border border-laser-cyan/50 shadow-[0_0_10px_rgba(0,242,254,0.4)]">
              {telemetry.depthMeters}m
            </span>
          </div>
        </div>

        {/* Vertical Track */}
        <div className="relative w-1.5 h-72 bg-slate-800/80 rounded-full overflow-hidden">
          <div
            className="w-full bg-gradient-to-b from-sky-400 via-laser-cyan to-blue-600 transition-all duration-200"
            style={{ height: `${clampedRatio * 100}%` }}
          />
        </div>
      </div>
    </aside>
  );
}