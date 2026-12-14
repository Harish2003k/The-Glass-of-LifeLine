import React, { useState } from "react";
import { Wrench, Ship, ShieldAlert, CheckCircle2 } from "lucide-react";

const FAULT_CAUSES = [
  {
    cause: "Commercial Bottom-Trawling Fishing Nets",
    sharePct: 41,
    color: "bg-laser-crimson",
    detail: "Heavy steel otter boards dragged across continental shelves snag shallow cables."
  },
  {
    cause: "Dragging Ship Anchors",
    sharePct: 32,
    color: "bg-amber-400",
    detail: "Cargo vessels dropping or dragging multi-ton anchors outside designated anchorage zones."
  },
  {
    cause: "Undersea Earthquakes & Turbidity Mudslides",
    sharePct: 12,
    color: "bg-laser-cyan",
    detail: "Seismic avalanches racing down submarine canyons snap cables under tens of tons of tension."
  },
  {
    cause: "Seabed Abrasion & Chafing on Volcanic Rock",
    sharePct: 9,
    color: "bg-sky-400",
    detail: "Deep tidal currents rub cables back and forth against sharp basalt seamounts."
  },
  {
    cause: "Shark Bites, Component Failure & Sabotage",
    sharePct: 6,
    color: "bg-purple-400",
    detail: "State-sponsored hybrid warfare anchor drags (Baltic/Red Sea) and deep-water shark bites."
  }
];

const REPAIR_STEPS = [
  {
    step: 1,
    title: "1. Optical Time-Domain Reflectometry (OTDR) Pinpoint",
    duration: "Hour 0 – Hour 2",
    depth: "Shore Landing Station",
    description:
      "Engineers fire a diagnostic laser pulse down the broken glass fiber. By measuring the exact microsecond the light reflects back from the fractured mirror-end, they locate the break within 50 meters across a 6,000 km ocean."
  },
  {
    step: 2,
    title: "2. Dispatching one of 60 Global Cable Repair Ships",
    duration: "Day 1 – Day 7",
    depth: "Surface Transit",
    description:
      "Only ~60 specialized cable repair ships exist on Earth. The nearest standby vessel (loaded with spare fiber drums) sails to the GPS coordinates and holds position within 1 meter using Dynamic Positioning thrusters."
  },
  {
    step: 3,
    title: "3. Dragging the Flatfish Grapnel at 4,000 Meters",
    duration: "Day 8 – Day 10",
    depth: "4,000m Abyssal Floor",
    description:
      "Because ROV submarines often cannot lift heavy cables in deep trenches, the ship lowers a multi-pronged steel hook ('grapnel') on 5 km of steel rope, dragging it perpendicular across the dark mud until tension spikes."
  },
  {
    step: 4,
    title: "4. Cutting, Hauling & Buoy-Parking Both Ends",
    duration: "Day 11 – Day 12",
    depth: "Winching to Deck",
    description:
      "It takes 8+ hours just to winch the severed cable end from the seabed to the ship's deck. The first end is sealed, tied to a giant orange surface buoy, and floated while the ship grapples for the second broken end."
  },
  {
    step: 5,
    title: "5. Cleanroom Fusion Splicing & Final Bight Drop",
    duration: "Day 13 – Day 15",
    depth: "Shipboard Cleanroom Lab",
    description:
      "Inside a dust-free lab on the rocking ship, technicians align 125-micron glass strands under microscopes and fuse them with an electric arc. A new several-kilometer loop ('final bight') is spliced in and lowered back to the abyss."
  }
];

export default function FaultCausesAndRepair() {
  const [activeRepairStep, setActiveRepairStep] = useState(0);
  const currentStep = REPAIR_STEPS[activeRepairStep];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6 border-t border-slate-800">
      {/* Left 5 Cols: Empirical Breakdown of 200+ Annual Cable Cuts */}
      <div className="lg:col-span-5 p-5 rounded-2xl bg-abyss-950/90 border border-slate-800 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase text-laser-crimson flex items-center gap-1.5">
            <ShieldAlert className="w-3.5 h-3.5" /> ICPC Empirical Dataset (200+ Faults/Year)
          </span>
          <h4 className="font-display text-lg font-bold text-white mt-0.5">
            What Actually Cuts Subsea Cables?
          </h4>
        </div>

        <div className="space-y-3">
          {FAULT_CAUSES.map((item) => (
            <div key={item.cause} className="space-y-1">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-200">{item.cause}</span>
                <span className="text-white font-bold">{item.sharePct}%</span>
              </div>
              <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
                <div
                  className={`h-full ${item.color} rounded-full`}
                  style={{ width: `${item.sharePct}%` }}
                />
              </div>
              <p className="text-[11px] text-slate-400">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Right 7 Cols: Interactive 5-Step Deep-Sea Repair Ship Simulator */}
      <div className="lg:col-span-7 p-5 rounded-2xl bg-abyss-950/90 border border-slate-800 flex flex-col justify-between space-y-4">
        <div>
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono uppercase text-laser-cyan flex items-center gap-1.5">
              <Ship className="w-3.5 h-3.5" /> Deep-Sea Recovery Protocol
            </span>
            <span className="text-xs font-mono text-amber-400">
              Avg Cost: $1M – $3M per Repair
            </span>
          </div>
          <h4 className="font-display text-lg font-bold text-white mt-0.5">
            How Do You Splice Hair-Thin Glass 4,000 Meters Underwater?
          </h4>
        </div>

        {/* Interactive Stepper Buttons */}
        <div className="grid grid-cols-5 gap-2">
          {REPAIR_STEPS.map((s, idx) => (
            <button
              key={s.step}
              onClick={() => setActiveRepairStep(idx)}
              className={`py-2 px-1 rounded-xl font-mono text-xs transition border ${
                idx === activeRepairStep
                  ? "bg-laser-cyan/20 border-laser-cyan text-laser-cyan font-bold shadow-[0_0_12px_rgba(0,242,254,0.25)]"
                  : "bg-abyss-900 border-slate-800 text-slate-400 hover:text-slate-200"
              }`}
            >
              Step {s.step}
            </button>
          ))}
        </div>

        {/* Active Step Display Card */}
        <div className="p-4 rounded-xl bg-abyss-900/90 border border-slate-800 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
            <span className="text-laser-cyan font-bold">{currentStep.title}</span>
            <span className="px-2 py-0.5 rounded bg-slate-800 text-amber-300">
              {currentStep.duration}
            </span>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">{currentStep.description}</p>
          <div className="text-[11px] font-mono text-slate-400 pt-1 flex items-center gap-1.5">
            <Wrench className="w-3.5 h-3.5 text-emerald-400" /> Operational Zone:{" "}
            <span className="text-slate-200">{currentStep.depth}</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs font-mono text-slate-400">
          <span>Click Steps 1–5 above to trace the marine recovery process</span>
          <button
            onClick={() => setActiveRepairStep((prev) => (prev + 1) % REPAIR_STEPS.length)}
            className="text-laser-cyan hover:underline"
          >
            Next Step →
          </button>
        </div>
      </div>
    </div>
  );
}