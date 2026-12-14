import React, { useState } from "react";
import { TrendingUp, Building2, History } from "lucide-react";

const OWNERSHIP_ERAS = [
  {
    year: "2004",
    hyperscalersPct: 2,
    telecomsPct: 98,
    capacityTbps: 4,
    note: "Traditional state telecom consortiums (AT&T, BT, Orange, NTT) own 98% of subsea capacity."
  },
  {
    year: "2012",
    hyperscalersPct: 11,
    telecomsPct: 89,
    capacityTbps: 42,
    note: "Google invests in Unity & SJC cables in Asia to link its own cloud data centers."
  },
  {
    year: "2018",
    hyperscalersPct: 44,
    telecomsPct: 56,
    capacityTbps: 280,
    note: "Meta & Microsoft launch MAREA across the Atlantic; Big Tech passes 40% share."
  },
  {
    year: "2022",
    hyperscalersPct: 63,
    telecomsPct: 37,
    capacityTbps: 890,
    note: "Google launches Grace Hopper, Equiano & Dunant—wholly privately owned by a single tech giant."
  },
  {
    year: "2026",
    hyperscalersPct: 74,
    telecomsPct: 26,
    capacityTbps: 1850,
    note: "Meta announces Project Waterworth (50,000 km global cable); 4 tech firms control nearly three-quarters of all subsea bandwidth."
  }
];

const HISTORICAL_MILESTONES = [
  {
    year: "1858",
    cable: "First Trans-Atlantic Telegraph",
    speed: "0.1 Words / Minute",
    multiplier: "1x Baseline",
    fact: "Queen Victoria's 98-word congratulatory message to US President Buchanan took 17 hours and 40 minutes to transmit through copper insulated with gutta-percha tree sap."
  },
  {
    year: "1956",
    cable: "TAT-1 (First Trans-Atlantic Telephone)",
    speed: "36 Simultaneous Voice Calls",
    multiplier: "10,000x Faster",
    fact: "Coaxial copper cable between Scotland and Newfoundland using vacuum-tube repeaters designed to last 20 years on the seabed."
  },
  {
    year: "1988",
    cable: "TAT-8 (First Subsea Fiber-Optic Cable)",
    speed: "280 Megabits / sec",
    multiplier: "100,000,000x Faster",
    fact: "Switched from copper electrons to laser photons in glass. Shark bites immediately plagued TAT-8 because sharks sensed the high-voltage power field."
  },
  {
    year: "2025",
    cable: "Amitié / Project Waterworth Class",
    speed: "400 to 500 Terabits / sec",
    multiplier: "1.4 Billion-x Faster than 1988",
    fact: "Uses 16 to 24 fiber pairs with Space-Division Multiplexing (SDM)—transmitting the entire printed Library of Congress every 0.4 milliseconds."
  }
];

export default function HyperscalerChart() {
  const [selectedEraIdx, setSelectedEraIdx] = useState(4);
  const activeEra = OWNERSHIP_ERAS[selectedEraIdx];

  return (
    <div className="glass-panel rounded-3xl p-6 md:p-8 border border-laser-cyan/30 my-20 max-w-4xl mx-auto shadow-2xl space-y-8">
      {/* Part 1: Who Owns the Ocean Floor? */}
      <div className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-laser-cyan flex items-center gap-2">
              <Building2 className="w-3.5 h-3.5" /> Geopolitical Ownership Shift (2004 – 2026)
            </span>
            <h3 className="font-display text-2xl md:text-3xl font-bold text-white mt-1">
              How 4 Tech Giants Quietly Bought the Ocean Floor
            </h3>
          </div>
          <div className="flex items-center gap-4 text-xs font-mono">
            <span className="flex items-center gap-1.5 text-laser-cyan">
              <span className="w-3 h-3 rounded-sm bg-laser-cyan inline-block" /> Meta, Google,
              AWS, Microsoft
            </span>
            <span className="flex items-center gap-1.5 text-slate-400">
              <span className="w-3 h-3 rounded-sm bg-slate-700 inline-block" /> Traditional
              Telecoms
            </span>
          </div>
        </div>

        <p className="text-sm text-slate-300 leading-relaxed">
          For 150 years, submarine cables were built by alliances of national telephone companies.
          In the last decade, <strong className="text-white">Google, Meta, Microsoft, and Amazon</strong>{" "}
          became the primary financiers and sole owners of transoceanic cables. Click any year
          below to inspect the shift:
        </p>

        {/* Interactive Stacked Bar Chart */}
        <div className="space-y-3 pt-2">
          {OWNERSHIP_ERAS.map((era, idx) => {
            const isSelected = idx === selectedEraIdx;
            return (
              <div
                key={era.year}
                onClick={() => setSelectedEraIdx(idx)}
                className={`p-3 rounded-xl border cursor-pointer transition-all ${
                  isSelected
                    ? "bg-abyss-900 border-laser-cyan shadow-[0_0_15px_rgba(0,242,254,0.15)]"
                    : "bg-abyss-950/70 border-slate-800/80 hover:border-slate-700"
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono mb-1.5">
                  <span className="font-bold text-white">{era.year}</span>
                  <span className="text-laser-cyan">
                    Hyperscalers: {era.hyperscalersPct}% • Telecoms: {era.telecomsPct}%
                  </span>
                </div>

                <div className="w-full h-4 bg-slate-800 rounded-lg overflow-hidden flex">
                  <div
                    className="h-full bg-gradient-to-r from-laser-cyan to-blue-500 transition-all duration-500"
                    style={{ width: `${era.hyperscalersPct}%` }}
                  />
                  <div
                    className="h-full bg-slate-700 transition-all duration-500"
                    style={{ width: `${era.telecomsPct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Year Callout Box */}
        <div className="p-4 rounded-2xl bg-abyss-950 border border-laser-cyan/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-mono text-laser-cyan uppercase">
              {activeEra.year} Market Snapshot
            </div>
            <div className="text-sm text-slate-200">{activeEra.note}</div>
          </div>
          <div className="shrink-0 text-right font-mono">
            <div className="text-[10px] text-slate-400 uppercase">Global Lit Capacity</div>
            <div className="text-xl font-bold text-amber-400">
              {activeEra.capacityTbps.toLocaleString()} Tbps
            </div>
          </div>
        </div>
      </div>

      {/* Part 2: 165-Year Bandwidth Evolution Timeline */}
      <div className="pt-6 border-t border-slate-800 space-y-4">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-amber-400">
          <History className="w-4 h-4" /> From Gutta-Percha Copper to Laser Glass (1858 – 2025)
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {HISTORICAL_MILESTONES.map((m) => (
            <div
              key={m.year}
              className="p-4 rounded-2xl bg-abyss-950/90 border border-slate-800 flex flex-col justify-between space-y-3"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-laser-cyan font-bold text-base">{m.year}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-amber-300">
                    {m.multiplier}
                  </span>
                </div>
                <div className="font-display font-bold text-white text-sm mt-1">{m.cable}</div>
                <div className="text-xs font-mono text-emerald-400 mt-1">{m.speed}</div>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">{m.fact}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}