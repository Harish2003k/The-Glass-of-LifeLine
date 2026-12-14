import React from 'react';
import CableCrossSectionSVG from '../common/CableCrossSectionSVG';
import HistoricalMorseSlider from '../common/HistoricalMorseSlider';
import { Layers, Shield, Eye, Cpu, Compass } from 'lucide-react';

export default function Act2_GardenHose() {
  return (
    <section className="relative w-full max-w-6xl mx-auto px-4 md:px-8 py-24 z-10 font-sans">
      
      {/* Chapter Marker */}
      <div className="flex items-center gap-3 mb-4">
        <span className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 font-mono text-xs uppercase tracking-widest">
          Act II: Anatomy & Physics
        </span>
        <div className="h-[1px] flex-1 bg-gradient-to-r from-blue-500/30 to-transparent"></div>
      </div>

      <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-6">
        The Anatomy of a Garden Hose
      </h2>

      <p className="text-slate-300 text-base md:text-lg leading-relaxed max-w-3xl mb-12">
        How does a wire barely thicker than a thumb survive 80 MPa of hydrostatic pressure (800 times atmospheric pressure), shark bites, tectonic shifts, and anchor dragging? It relies on concentric engineering armor enclosing hair-thin glass strands.
      </p>

      {/* 2D Interactive CAD Blueprint & Hair Comparison */}
      <CableCrossSectionSVG />

      {/* 165-Year Historical Scrubber: 1858 Morse to 2026 Laser */}
      <HistoricalMorseSlider />

      {/* Micro-scale Physical Architecture Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-12">
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800">
          <div className="flex items-center gap-3 mb-3 text-cyan-400">
            <Cpu className="w-5 h-5" />
            <h4 className="font-bold font-mono text-white">The 125-Micron Paradox</h4>
          </div>
          <p className="text-slate-300 text-xs md:text-sm leading-relaxed">
            While the outer protective armor is 17mm to 50mm, the actual working payload is high-purity fused silica glass with a core diameter of just 9 microns and cladding of 125 microns — comparable to a human hair.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800">
          <div className="flex items-center gap-3 mb-3 text-emerald-400">
            <Shield className="w-5 h-5" />
            <h4 className="font-bold font-mono text-white">Total Internal Reflection</h4>
          </div>
          <p className="text-slate-300 text-xs md:text-sm leading-relaxed font-mono">
            Laser pulses ricochet through germanium-doped silica with a refractive index of n = 1.4682, transmitting data across 6,000+ kilometers at 204,190 km/s without a single electronic repeater for up to 100km stretches.
          </p>
        </div>
      </div>

    </section>
  );
}
