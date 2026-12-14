import GeopoliticalRiskMatrix from '../common/GeopoliticalRiskMatrix';
import GlobalResilienceBenchmark from "../common/GlobalResilienceBenchmark";
import React from "react";
import ScrollCard from "../common/ScrollCard";
import MetricBadge from "../common/MetricBadge";
import HyperscalerChart from "../common/HyperscalerChart";
import { GLOBAL_CHOKEPOINTS } from "../../data/chokepointsData";
import { AlertTriangle, Anchor } from "lucide-react";

export default function Act3_Chokepoints() {
  return (
    <section data-act="3" className="relative z-10 max-w-6xl mx-auto px-4 py-24">
      {/* Act III Intro */}
      <div className="max-w-2xl mr-auto mb-28 glass-panel p-8 rounded-2xl">
        <span className="font-mono text-xs uppercase tracking-widest text-laser-crimson">
          Act III • Geopolitical & Seismic Chokepoints
        </span>
        <h2 className="font-display text-3xl md:text-5xl font-bold text-white mt-2">
          5 Fragile Bottlenecks Where the World’s Cables Converge
        </h2>
        <p className="text-slate-300 mt-3 text-sm md:text-base">
          Because laying cable across deep ocean trenches is expensive, telecommunications giants
          funnel dozens of intercontinental cables through the exact same narrow straits and canals.
          Scroll to tour the planet’s highest-risk fault lines on the 3D globe.
        </p>
      </div>

      {/* Chokepoint Cards */}
      {GLOBAL_CHOKEPOINTS.map((cp, idx) => (
        <ScrollCard
          key={cp.id}
          stepIndex={idx}
          eyebrow={`${cp.region} • Risk: ${cp.riskLevel}`}
          title={`${idx + 1}. ${cp.name}`}
          align="left"
          variant={cp.riskLevel === "CRITICAL" ? "danger" : "default"}
        >
          <p className="text-slate-200">{cp.recentIncident}</p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
            <MetricBadge
              label="Active Cables"
              value={cp.cableCount}
              unit="lines"
              subtext="Squeezed into corridor"
              accent="crimson"
            />
            <MetricBadge
              label="Europe–Asia Traffic"
              value={`${cp.euroAsiaTrafficPercent}%`}
              subtext={`${cp.globalTrafficSharePercent}% of global capacity`}
              accent="amber"
            />
            <MetricBadge
              label="Average Depth"
              value={cp.avgDepthMeters}
              unit="m"
              subtext={cp.avgDepthMeters < 150 ? "Shallow Anchor Zone!" : "Seismic Canyon"}
              accent="cyan"
            />
          </div>

          {/* Primary Hazards Pills */}
          <div className="pt-3">
            <div className="text-[11px] font-mono uppercase text-slate-400 mb-2 flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-400" /> Primary Threat Vectors:
            </div>
            <div className="flex flex-wrap gap-1.5">
              {cp.primaryHazards.map((hazard) => (
                <span
                  key={hazard}
                  className="px-2.5 py-1 rounded-full text-xs font-mono bg-slate-800/90 text-slate-200 border border-slate-700"
                >
                  {hazard}
                </span>
              ))}
            </div>
          </div>

          {/* Key Cable Systems */}
          <div className="pt-2 border-t border-slate-800/80 text-xs font-mono text-slate-400 flex items-center gap-2 flex-wrap">
            <Anchor className="w-3.5 h-3.5 text-laser-cyan shrink-0" />
            <span>Major Systems:</span>
            <span className="text-slate-200">{cp.keyCables.join(" • ")}</span>
          </div>
        </ScrollCard>
      ))}

      {/* Historical Evolution & Big Tech Ownership Takeover Chart */}
      <HyperscalerChart />
      {/* Global SPOF Resilience Index & Live Benchmark */}
      <GlobalResilienceBenchmark />
          {/* Sovereign Geopolitical Risk Explorer */}
      <GeopoliticalRiskMatrix />
    </section>
  );
}