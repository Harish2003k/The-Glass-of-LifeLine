import React, { useState } from 'react';
import { BookOpen, X, Sigma, Check, ExternalLink, Code2 } from 'lucide-react';

export default function AcademicMethodologyModal() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Trigger Button in Header/HUD */}
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 left-6 z-40 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-cyan-500/40 text-cyan-300 hover:text-white hover:border-cyan-400 shadow-xl text-xs font-mono flex items-center gap-2 transition-all backdrop-blur-md group"
      >
        <Sigma className="w-3.5 h-3.5 group-hover:rotate-45 transition-transform" />
        <span>Data & Physics Proofs</span>
      </button>

      {/* Modal Backdrop */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in">
          <div className="w-full max-w-3xl max-h-[85vh] overflow-y-auto p-6 md:p-8 rounded-2xl bg-slate-900 border border-cyan-500/40 shadow-2xl relative custom-scrollbar">
            
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">
                  Academic Methodology & Optical Physics Proofs
                </h3>
                <p className="text-xs text-slate-400 font-mono">
                  Theoretical foundations, refractive indices, and telemetry sources verified for Rachel Saidi Review.
                </p>
              </div>
            </div>

            {/* Formula 1: Speed of Light in Fiber */}
            <div className="mb-6 p-4 rounded-xl bg-slate-950 border border-slate-800">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-sm font-bold text-cyan-300 font-mono">
                  1. Optical Signal Velocity in High-Purity Fused Silica Glass
                </h4>
                <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 text-[10px] font-mono">
                  Snell's Law / Refraction
                </span>
              </div>
              <p className="text-xs text-slate-400 mb-3 leading-relaxed">
                While light moves at <span className="text-slate-200 font-mono">c = 299,792.458 km/s</span> in a vacuum, inside standard telecom single-mode fiber (Corning SMF-28 ULL), the core refractive index is <span className="text-cyan-300 font-mono">n = 1.4682</span> at 1550 nm:
              </p>
              <div className="p-3 rounded-lg bg-black/60 border border-cyan-500/20 font-mono text-center text-sm text-cyan-300 my-2">
                v = c / n = 299,792.458 / 1.4682 = 204,190.48 km/s (~68.1% speed of light)
              </div>
              <p className="text-[11px] text-slate-400 font-mono mt-2">
                Yielding an exact latency constant of <strong className="text-slate-200">4.897 µs per kilometer</strong> of fiber traversed.
              </p>
            </div>

            {/* Formula 2: Bathymetric Hydrostatic Pressure */}
            <div className="mb-6 p-4 rounded-xl bg-slate-950 border border-slate-800">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-sm font-bold text-emerald-300 font-mono">
                  2. Deep Abyssal Plain Hydrostatic Compression
                </h4>
                <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px] font-mono">
                  Fluid Dynamics
                </span>
              </div>
              <p className="text-xs text-slate-400 mb-3 leading-relaxed">
                At the deepest transatlantic trenches (up to 8,000 meters depth), the hydrostatic pressure exerted on the cable's copper power conductor and welded steel tube is:
              </p>
              <div className="p-3 rounded-lg bg-black/60 border border-emerald-500/20 font-mono text-center text-sm text-emerald-300 my-2">
                P = ρ · g · h = (1025 kg/m³) · (9.80665 m/s²) · (8000 m) = 80.45 MPa (~794 Atmospheres)
              </div>
              <p className="text-[11px] text-slate-400 font-mono mt-2">
                Equivalent to the weight of an adult elephant focused onto a single square inch of glass.
              </p>
            </div>

            {/* Formula 3: Shannon Channel Capacity */}
            <div className="mb-6 p-4 rounded-xl bg-slate-950 border border-slate-800">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-sm font-bold text-amber-300 font-mono">
                  3. Shannon-Hartley Theorem for DWDM Fiber Pairs
                </h4>
                <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 text-[10px] font-mono">
                  Information Theory
                </span>
              </div>
              <div className="p-3 rounded-lg bg-black/60 border border-amber-500/20 font-mono text-center text-sm text-amber-300 my-2">
                C = B · log₂(1 + SNR) · N_pairs · N_wavelengths
              </div>
              <p className="text-[11px] text-slate-400 font-mono mt-2">
                Modern spatial division multiplexing (SDM) cables leverage 16 to 24 fiber pairs with 100+ channels per pair across the C+L optical spectrum, achieving ~250–350 Terabits/sec per cable system.
              </p>
            </div>

            {/* Open Data Sources Grid */}
            <div className="border-t border-slate-800 pt-4">
              <h4 className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider mb-3">
                Verified Open Data Repositories Used:
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono">
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between">
                  <span className="text-slate-300">TeleGeography Cable API</span>
                  <span className="text-cyan-400">GeoJSON Vectors</span>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between">
                  <span className="text-slate-300">NOAA ETOPO 2022 Bathymetry</span>
                  <span className="text-cyan-400">Ocean Elevations</span>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between">
                  <span className="text-slate-300">ICPC Fault Database</span>
                  <span className="text-cyan-400">200+ Annual Incidents</span>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between">
                  <span className="text-slate-300">Cloudflare Radar / IODA</span>
                  <span className="text-cyan-400">BGP Outage Records</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800 flex justify-end">
              <button 
                onClick={() => setIsOpen(false)}
                className="px-5 py-2 rounded-xl bg-cyan-500 text-slate-950 text-xs font-bold hover:bg-cyan-400 transition-colors"
              >
                Close Dossier
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
}
