import ExecutiveSummaryDossier from "../common/ExecutiveSummaryDossier";
// Opening title screen & myth-buster hook
import React from "react";
import { ArrowDown, Globe, ShieldAlert, Zap } from "lucide-react";

export default function HeroSection() {
  const startDive = () => {
    const act1 = document.querySelector('[data-act="1"]');
    if (act1) act1.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      data-act="0"
      className="relative min-h-screen flex flex-col justify-center items-center px-4 pt-20 pb-16 text-center z-10"
    >
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Contest Eyebrow Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-laser-cyan/40 text-laser-cyan font-mono text-xs uppercase tracking-widest">
          <span className="w-2 h-2 rounded-full bg-laser-cyan animate-ping" />
          Interactive Bathymetric Data Investigation
        </div>

        {/* Main Headline */}
        <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white leading-[1.08]">
          The Glass{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-laser-cyan via-sky-300 to-blue-500 text-glow-cyan">
            Lifeline
          </span>
        </h1>

        {/* Subheadline Myth-Buster */}
        <p className="max-w-2xl mx-auto text-lg sm:text-xl md:text-2xl text-slate-300 font-light leading-relaxed">
          You were told the internet lives in <span className="text-white font-medium">“The Cloud.”</span>{" "}
          In reality, <span className="text-laser-cyan font-semibold">99.6% of all transoceanic data</span>{" "}
          races through hair-thin glass tubes no wider than a garden hose—lying unprotected in the pitch-black mud{" "}
          <span className="text-white font-medium">20,000 feet under the sea.</span>
        </p>

        {/* Animated Laser Divider */}
        <div className="w-48 h-[2px] mx-auto laser-line rounded-full my-4" />

        {/* 3 Key Macro Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto pt-4 text-left">
          <div className="glass-panel p-4 rounded-xl border border-slate-800/80">
            <div className="flex items-center gap-2 text-laser-cyan font-mono text-xs uppercase">
              <Globe className="w-4 h-4" /> Global Backbone
            </div>
            <div className="font-display text-2xl md:text-3xl font-bold text-white mt-1">
              ~600 Cables
            </div>
            <div className="text-xs text-slate-400 mt-0.5">
              1.4 million km of subsea glass wrapping the planet
            </div>
          </div>

          <div className="glass-panel p-4 rounded-xl border border-slate-800/80">
            <div className="flex items-center gap-2 text-amber-400 font-mono text-xs uppercase">
              <Zap className="w-4 h-4" /> Economic Pulse
            </div>
            <div className="font-display text-2xl md:text-3xl font-bold text-white mt-1">
              $10 Trillion
            </div>
            <div className="text-xs text-slate-400 mt-0.5">
              Daily SWIFT & financial trades carried undersea
            </div>
          </div>

          <div className="glass-panel p-4 rounded-xl border border-slate-800/80">
            <div className="flex items-center gap-2 text-laser-crimson font-mono text-xs uppercase">
              <ShieldAlert className="w-4 h-4" /> Physical Fragility
            </div>
            <div className="font-display text-2xl md:text-3xl font-bold text-white mt-1">
              200+ Cuts/Yr
            </div>
            <div className="text-xs text-slate-400 mt-0.5">
              Snapped by anchors, trawlers, quakes & sabotage
            </div>
          </div>
        </div>

        {/* Scroll Prompt Button */}
        <div className="pt-8">
          <button
            onClick={startDive}
            className="group inline-flex flex-col items-center gap-2 text-xs font-mono uppercase tracking-widest text-slate-300 hover:text-laser-cyan transition-colors"
          >
            <span>Scroll to Dive 8,000 Meters Below the Cloud</span>
            <span className="w-10 h-10 rounded-full glass-panel border border-laser-cyan/40 flex items-center justify-center group-hover:translate-y-1 transition-transform">
              <ArrowDown className="w-4 h-4 text-laser-cyan animate-bounce" />
            </span>
          </button>
        </div>
      </div>
      <ExecutiveSummaryDossier />
    </section>
  );
}