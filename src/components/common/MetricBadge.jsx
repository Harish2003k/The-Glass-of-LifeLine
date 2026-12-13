// Animated data callout badge
import React from "react";

export default function MetricBadge({
  label,
  value,
  unit = "",
  subtext = "",
  accent = "cyan" // "cyan" | "amber" | "crimson"
}) {
  const colorMap = {
    cyan: "text-laser-cyan border-laser-cyan/30 bg-laser-cyan/5",
    amber: "text-amber-400 border-amber-400/30 bg-amber-400/5",
    crimson: "text-laser-crimson border-laser-crimson/30 bg-laser-crimson/5"
  };

  return (
    <div className={`rounded-xl border p-3.5 ${colorMap[accent] || colorMap.cyan}`}>
      <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1">
        {label}
      </div>
      <div className="font-display text-2xl md:text-3xl font-bold tracking-tight">
        {value}
        {unit && <span className="text-sm font-mono ml-1 opacity-80">{unit}</span>}
      </div>
      {subtext && <div className="text-xs text-slate-400 mt-1">{subtext}</div>}
    </div>
  );
}