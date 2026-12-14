import PersonalFootprintWidget from "../common/PersonalFootprintWidget";
import React from "react";
import ScrollCard from "../common/ScrollCard";
import MetricBadge from "../common/MetricBadge";
import BandwidthDotMatrix from "../common/BandwidthDotMatrix";
import { OCEAN_ZONES } from "../../data/oceanZonesData";

export default function Act1_TheCloudMyth() {
  return (
    <section data-act="1" className="relative z-10 max-w-6xl mx-auto px-4 py-24">
      {/* Act Header */}
      <div className="max-w-2xl mx-auto text-center mb-12 glass-panel p-8 rounded-2xl">
        <span className="font-mono text-xs uppercase tracking-widest text-laser-cyan">
          Act I • The Bathymetric Descent
        </span>
        <h2 className="font-display text-3xl md:text-5xl font-bold text-white mt-2">
          Diving 26,000 Feet Below “The Cloud”
        </h2>
        <p className="text-slate-300 mt-3 text-sm md:text-base">
          As you scroll down this page, you are descending through the real physical layers of the
          ocean. Watch the depth gauge on the right as sunlight vanishes and pressure climbs to
          850 atmospheres.
        </p>
      </div>

      {/* Interactive 250-Dot Bandwidth Unit Visualization + Live Session Counter */}
      <BandwidthDotMatrix />

      {/* Step Cards for each Ocean Zone */}
      {OCEAN_ZONES.map((zone, idx) => (
        <ScrollCard
          key={zone.id}
          stepIndex={idx}
          eyebrow={`${zone.name} • ${zone.displayDepth}`}
          title={zone.headline}
          align={idx % 2 === 0 ? "left" : "right"}
          variant={idx === 1 ? "danger" : "default"}
        >
          <p>{zone.description}</p>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <MetricBadge
              label="Global Internet Share"
              value={zone.trafficShare}
              subtext={idx === 0 ? "Satellites (Starlink/GEO)" : "Subsea Fiber Backbone"}
              accent={idx === 0 ? "amber" : "cyan"}
            />
            <MetricBadge
              label="Hydrostatic Pressure"
              value={zone.pressureAtm}
              unit="ATM"
              subtext={`Temp: ${zone.temperature}`}
              accent={zone.pressureAtm > 300 ? "crimson" : "cyan"}
            />
          </div>

          <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono text-slate-400">
            <span>Reference Marker:</span>
            <span className="text-slate-200">{zone.milestoneObject}</span>
          </div>
        </ScrollCard>
      ))}
      <PersonalFootprintWidget />
    </section>
  );
}