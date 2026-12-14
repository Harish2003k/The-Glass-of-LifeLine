import React from "react";
import ScrollCard from "../common/ScrollCard";
import MetricBadge from "../common/MetricBadge";
import CableCrossSectionSVG from "../common/CableCrossSectionSVG";
import { CABLE_LAYERS, CABLE_COMPARISON_METRICS } from "../../data/cableAnatomyData";

export default function Act2_GardenHose() {
  return (
    <section data-act="2" className="relative z-10 max-w-6xl mx-auto px-4 py-24">
      {/* Act II Intro Header + Interactive Scale Comparison */}
      <div className="max-w-2xl mr-auto mb-16 glass-panel p-8 rounded-2xl">
        <span className="font-mono text-xs uppercase tracking-widest text-laser-cyan">
          Act II • 3D Mechanical Dissection
        </span>
        <h2 className="font-display text-3xl md:text-5xl font-bold text-white mt-2">
          Inside the 17mm Garden Hose
        </h2>
        <p className="text-slate-300 mt-3 text-sm md:text-base">
          People imagine transoceanic cables as giant pipes several feet wide. In the deep abyssal
          sea, a cable is only <strong>17 millimeters (0.67 inches)</strong> thick—narrower than a
          backyard garden hose. Scroll to peel open all 8 protective layers in 3D.
        </p>

        {/* Visual Diameter Scale Comparison */}
        <div className="mt-6 p-4 rounded-xl bg-abyss-950/90 border border-slate-800 flex items-center justify-around gap-4">
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-full border-2 border-slate-400 bg-slate-800/60 flex items-center justify-center text-xs font-mono text-white">
              69mm
            </div>
            <span className="text-[11px] font-mono text-slate-400 mt-2">
              Shore Armored Cable
            </span>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-7 h-7 rounded-full border-2 border-emerald-400 bg-emerald-950/60 flex items-center justify-center text-[10px] font-mono text-emerald-300">
              19mm
            </div>
            <span className="text-[11px] font-mono text-slate-400 mt-2">
              Standard Garden Hose
            </span>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-6 h-6 rounded-full border-2 border-laser-cyan bg-laser-cyan/20 shadow-[0_0_15px_#00f2fe] flex items-center justify-center text-[10px] font-mono text-laser-cyan">
              17mm
            </div>
            <span className="text-[11px] font-mono text-laser-cyan mt-2 font-semibold">
              Deep-Sea Internet Cable
            </span>
          </div>
        </div>
      </div>

      {/* Interactive 2D CAD Blueprint & Micron Scale Comparison */}
      <CableCrossSectionSVG />

      {/* Scroll Steps for All 8 Concentric Layers */}
      {CABLE_LAYERS.map((layer, idx) => (
        <ScrollCard
          key={layer.id}
          stepIndex={idx}
          eyebrow={`Layer 0${layer.layerNumber} of 08 • Ø ${layer.outerDiameterMm}mm`}
          title={layer.name}
          align="left"
          variant={idx === CABLE_LAYERS.length - 1 ? "highlight" : "default"}
        >
          <p>{layer.fact}</p>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <MetricBadge
              label="Primary Function"
              value={layer.role.split(" ")[0]}
              subtext={layer.role}
              accent={idx === 5 ? "amber" : "cyan"}
            />
            <MetricBadge
              label="Wall Thickness"
              value={layer.thicknessMm}
              unit="mm"
              subtext={layer.material}
              accent="cyan"
            />
          </div>

          {idx === CABLE_LAYERS.length - 1 && (
            <div className="mt-4 p-3.5 rounded-xl bg-laser-cyan/10 border border-laser-cyan/40 text-xs font-mono text-laser-cyan">
              ⚡ CAPACITY BENCHMARK: A single modern cable (like Meta’s Amitié) carries{" "}
              {CABLE_COMPARISON_METRICS.maxCapacityTbps} Terabits/sec—enough to stream 80 million
              4K videos simultaneously through 16 pairs of glass hair.
            </div>
          )}
        </ScrollCard>
      ))}
    </section>
  );
}