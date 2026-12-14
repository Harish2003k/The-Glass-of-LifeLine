import React, { useState } from 'react';
import { OCEAN_ZONES, getZoneForDepth } from '../../data/oceanZonesData';
import SoundController from './SoundController';
import { Anchor, ShieldAlert, Cpu, Sparkles, BookOpen, Layers } from 'lucide-react';

export default function TelemetryNavbar({ currentAct = 0, currentDepth = 0 }) {
  const depth = Math.max(0, Number(currentDepth) || 0);
  const currentZone = getZoneForDepth(depth);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-slate-950/80 border-b border-slate-800/80 backdrop-blur-xl px-4 py-2.5">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 font-mono text-xs">
        
        {/* Brand Title */}
        <div className="flex items-center gap-2.5">
          <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping"></div>
          <a href="#" className="font-bold text-white tracking-wider flex items-center gap-1.5 hover:text-cyan-300 transition-colors">
            <span className="text-cyan-400">THE GLASS</span> LIFELINE
          </a>
          <span className="hidden sm:inline-block px-2 py-0.5 rounded bg-slate-800 text-[10px] text-slate-400 border border-slate-700">
            99.6% Subsea Internet
          </span>
        </div>

        {/* Real-time Telemetry Status */}
        <div className="hidden md:flex items-center gap-6 text-[11px] text-slate-300">
          <div className="flex items-center gap-1.5">
            <span className="text-slate-500">Zone:</span>
            <span className="text-cyan-300 font-bold">{currentZone?.name || "Epipelagic"}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-slate-500">Depth:</span>
            <span className="text-white font-bold">{depth.toLocaleString()}m</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-slate-500">Signal Velocity:</span>
            <span className="text-emerald-400 font-bold">204,190 km/s</span>
          </div>
        </div>

        {/* Controls: Sound & Quick Acts */}
        <div className="flex items-center gap-3">
          <SoundController currentDepth={depth} />

          <div className="hidden lg:flex items-center gap-1 text-[10px]">
            {[1, 2, 3, 4, 5].map((actNum) => (
              <button
                key={actNum}
                onClick={() => {
                  const el = document.getElementById(`act-${actNum}`);
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`px-2 py-1 rounded transition-colors ${
                  currentAct === actNum 
                    ? 'bg-cyan-500 text-slate-950 font-bold' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                Act {actNum}
              </button>
            ))}
          </div>
        </div>

      </div>
    </header>
  );
}
