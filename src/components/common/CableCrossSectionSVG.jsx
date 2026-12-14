import React, { useState } from "react";
import { CABLE_LAYERS } from "../../data/cableAnatomyData";
import { Layers, Zap, Shield, Sparkles } from "lucide-react";

export default function CableCrossSectionSVG({ activeStepIndex = 0 }) {
  const [hoveredLayerIdx, setHoveredLayerIdx] = useState(null);

  const displayedIdx = hoveredLayerIdx !== null ? hoveredLayerIdx : activeStepIndex;
  const activeLayer =
    CABLE_LAYERS[Math.min(CABLE_LAYERS.length - 1, displayedIdx)] || CABLE_LAYERS[0];

  const center = 170;

  return (
    <div className="glass-panel rounded-3xl p-6 md:p-8 border border-laser-cyan/30 my-16 max-w-4xl mx-auto shadow-2xl">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-slate-800 pb-5 mb-6">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-laser-cyan flex items-center gap-2">
            <Layers className="w-3.5 h-3.5" /> Interactive CAD Cross-Section Blueprint
          </span>
          <h3 className="font-display text-2xl font-bold text-white mt-1">
            Hover or Click Any Concentric Ring to Inspect Specs
          </h3>
        </div>
        <div className="text-xs font-mono text-slate-400 bg-abyss-950 px-3 py-1.5 rounded-lg border border-slate-800">
          Scale: Shore-End Double Armored (Ø 69.0 mm)
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        {/* Left: Interactive Concentric SVG Rings */}
        <div className="md:col-span-6 flex flex-col items-center">
          <svg
            viewBox="0 0 340 340"
            className="w-full max-w-[310px] h-auto overflow-visible select-none"
          >
            {/* Outer CAD Crosshairs */}
            <line x1="170" y1="5" x2="170" y2="335" stroke="#1e293b" strokeDasharray="3 3" />
            <line x1="5" y1="170" x2="335" y2="170" stroke="#1e293b" strokeDasharray="3 3" />

            {/* Render all 8 concentric layers from largest (outer) to smallest (core) */}
            {CABLE_LAYERS.map((layer, idx) => {
              const radius = (layer.outerDiameterMm / 69.0) * 140;
              const isSelected = idx === displayedIdx;
              const isCore = idx === CABLE_LAYERS.length - 1;

              return (
                <g
                  key={layer.id}
                  onMouseEnter={() => setHoveredLayerIdx(idx)}
                  onMouseLeave={() => setHoveredLayerIdx(null)}
                  onClick={() => setHoveredLayerIdx(idx)}
                  className="cursor-pointer transition-all"
                >
                  <circle
                    cx={center}
                    cy={center}
                    r={radius}
                    fill={layer.color}
                    stroke={isSelected ? "#00f2fe" : "#0f172a"}
                    strokeWidth={isSelected ? 3 : 1.5}
                    opacity={isSelected ? 1 : 0.85}
                  />
                  {isCore && (
                    <>
                      {/* Individual Glowing Fiber Strands inside the Core */}
                      {[0, 60, 120, 180, 240, 300].map((angle) => {
                        const rad = (angle * Math.PI) / 180;
                        const fx = center + Math.cos(rad) * 5;
                        const fy = center + Math.sin(rad) * 5;
                        return (
                          <circle
                            key={angle}
                            cx={fx}
                            cy={fy}
                            r="1.8"
                            fill="#ffffff"
                          />
                        );
                      })}
                    </>
                  )}
                </g>
              );
            })}

            {/* Dimension Callout Line */}
            <line
              x1={center}
              y1={center}
              x2={center + 135}
              y2={center - 115}
              stroke="#00f2fe"
              strokeWidth="1.5"
            />
            <circle cx={center} cy={center} r="3" fill="#00f2fe" />
            <text
              x={center + 138}
              y={center - 118}
              textAnchor="end"
              className="fill-laser-cyan text-[10px] font-mono font-bold"
            >
              L0{activeLayer.layerNumber}: Ø{activeLayer.outerDiameterMm}mm
            </text>
          </svg>

          {/* Layer Quick-Select Number Buttons */}
          <div className="flex items-center gap-1.5 mt-4 flex-wrap justify-center">
            {CABLE_LAYERS.map((l, idx) => (
              <button
                key={l.id}
                onClick={() => setHoveredLayerIdx(idx)}
                className={`w-7 h-7 rounded-lg font-mono text-xs transition ${
                  idx === displayedIdx
                    ? "bg-laser-cyan text-abyss-950 font-bold shadow-[0_0_12px_#00f2fe]"
                    : "bg-abyss-950 text-slate-400 border border-slate-800 hover:border-slate-600"
                }`}
              >
                {l.layerNumber}
              </button>
            ))}
          </div>
        </div>

        {/* Right: Active Layer Engineering Readout + Human Hair Comparison */}
        <div className="md:col-span-6 space-y-4">
          <div className="p-5 rounded-2xl bg-abyss-950/90 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-laser-cyan uppercase">
                Layer 0{activeLayer.layerNumber} Specification
              </span>
              <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-200">
                Ø {activeLayer.outerDiameterMm} mm
              </span>
            </div>

            <h4 className="font-display text-xl font-bold text-white">
              {activeLayer.name}
            </h4>

            <p className="text-sm text-slate-300 leading-relaxed">{activeLayer.fact}</p>

            <div className="grid grid-cols-2 gap-3 pt-2 text-xs font-mono">
              <div className="p-2.5 rounded-xl bg-abyss-900 border border-slate-800">
                <div className="text-slate-400 text-[10px] uppercase">Composition</div>
                <div className="text-slate-100 mt-0.5">{activeLayer.material}</div>
              </div>
              <div className="p-2.5 rounded-xl bg-abyss-900 border border-slate-800">
                <div className="text-slate-400 text-[10px] uppercase">Engineering Role</div>
                <div className="text-laser-cyan mt-0.5">{activeLayer.role}</div>
              </div>
            </div>
          </div>

          {/* Micron Scale Comparison: Optical Glass vs. Human Hair */}
          <div className="p-4 rounded-2xl bg-abyss-950/90 border border-slate-800 space-y-2.5">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-amber-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Microscopic Core Scale
              </span>
              <span className="text-slate-400">1,000 µm = 1 mm</span>
            </div>

            <div className="space-y-2 text-xs font-mono">
              <div>
                <div className="flex justify-between text-slate-300 mb-1">
                  <span>Silica Optical Fiber Cladding</span>
                  <span className="text-laser-cyan">125 microns (µm)</span>
                </div>
                <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
                  <div className="w-[85%] h-full bg-laser-cyan rounded-full shadow-[0_0_8px_#00f2fe]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-slate-300 mb-1">
                  <span>Average Human Hair</span>
                  <span className="text-amber-400">100 microns (µm)</span>
                </div>
                <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
                  <div className="w-[68%] h-full bg-amber-400 rounded-full" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-slate-300 mb-1">
                  <span>Laser Light-Carrying Glass Core</span>
                  <span className="text-white">9 microns (µm)</span>
                </div>
                <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
                  <div className="w-[8%] h-full bg-white rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}