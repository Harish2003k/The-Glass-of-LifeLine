import React from 'react';
import { OCEAN_ZONES, getZoneForDepth } from '../../data/oceanZonesData';
import { Compass, Waves } from 'lucide-react';

export default function DepthRuler({ currentDepth = 0 }) {
  const depth = Math.max(0, Number(currentDepth) || 0);
  const currentZone = getZoneForDepth(depth);

  return (
    <div className="fixed left-4 top-1/2 -translate-y-1/2 z-30 hidden lg:flex flex-col items-start font-mono pointer-events-none select-none">
      
      {/* Current Depth Digital Readout */}
      <div className="p-3 rounded-xl bg-slate-900/90 border border-cyan-500/30 backdrop-blur-md shadow-2xl mb-4 pointer-events-auto">
        <div className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
          <Waves className="w-3.5 h-3.5 animate-pulse" />
          Depth Sonar
        </div>
        <div className="text-2xl font-black text-white tracking-tight">
          {depth.toLocaleString()} <span className="text-xs text-slate-400 font-normal">meters</span>
        </div>
        <div className="text-[11px] text-cyan-300 font-semibold mt-0.5">
          {currentZone?.name || "Epipelagic Zone"}
        </div>
        <div className="text-[9px] text-slate-400 mt-1">
          Pressure: {((depth * 1025 * 9.80665) / 1000000).toFixed(1)} MPa (~{Math.round(depth / 10)} atm)
        </div>
      </div>

      {/* Visual Depth Ruler Scale */}
      <div className="relative h-64 w-8 flex flex-col justify-between py-2 border-l-2 border-slate-700/80 pl-2">
        {OCEAN_ZONES.map((zone) => {
          const isActive = currentZone?.id === zone.id;
          return (
            <div key={zone.id} className="relative flex items-center group">
              <div className={`w-3 h-[2px] transition-all ${isActive ? 'bg-cyan-400 w-5 shadow-[0_0_8px_#22d3ee]' : 'bg-slate-700'}`}></div>
              <span className={`ml-2 text-[9px] whitespace-nowrap transition-colors ${isActive ? 'text-cyan-300 font-bold' : 'text-slate-500'}`}>
                {zone.minDepth}m
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
