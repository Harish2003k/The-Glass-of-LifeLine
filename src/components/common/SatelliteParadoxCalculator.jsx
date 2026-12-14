import React, { useState } from 'react';
import { Satellite, Cable, Zap, DollarSign, Clock, ShieldAlert, CheckCircle2 } from 'lucide-react';

export default function SatelliteParadoxCalculator() {
  const [cableTargetTbps, setCableTargetTbps] = useState(250); // e.g., Amitie or Dunant cable capacity
  
  // Real-world telemetry benchmarks:
  // Starlink v2 satellite usable throughput per bird = ~0.08 Tbps (80 Gbps downlink pool)
  // Falcon 9 launch cost = $67M per 22 satellites (~$3.04M per satellite launched)
  // Cable lifespan = 25 years | LEO Satellite lifespan = 5 years (requires 5x replenishment cycles)
  const satellitesNeeded = Math.ceil(cableTargetTbps / 0.08);
  const launchesNeeded = Math.ceil(satellitesNeeded / 22);
  const satelliteCapExMillions = Math.round(satellitesNeeded * 1.8 + launchesNeeded * 67);
  const satellite25YrCostBillions = ((satelliteCapExMillions * 5) / 1000).toFixed(2);
  
  // Subsea cable benchmarks:
  // Average transatlantic transoceanic cable system = ~$300M total build cost, 25-year operational lifespan
  const cableCostMillions = 320;
  const cableLatencyMs = 62; // Subsea silica transatlantic
  const leoLatencyMs = 88;   // Ground station -> LEO -> ISL -> LEO -> Ground station + weather jitter

  return (
    <div className="my-12 p-6 md:p-8 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-950 to-blue-950/40 border border-blue-500/30 shadow-2xl backdrop-blur-xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono mb-2">
            <ShieldAlert className="w-3.5 h-3.5" />
            THE #1 AUDIENCE MISCONCEPTION
          </div>
          <h3 className="text-2xl font-bold text-white tracking-tight">
            The Satellite Delusion: Why Space Cannot Replace Glass
          </h3>
          <p className="text-slate-400 text-sm mt-1 max-w-2xl">
            A common assumption is that Low-Earth Orbit (LEO) satellite constellations will render subsea cables obsolete. Let the physics and orbital RF economics speak.
          </p>
        </div>

        <div className="flex items-center gap-3 bg-slate-900/80 p-3 rounded-xl border border-slate-700/60">
          <label className="text-xs font-mono text-slate-300">Simulate Cable Capacity:</label>
          <div className="flex items-center gap-2">
            <input 
              type="range" 
              min="50" 
              max="500" 
              step="25"
              value={cableTargetTbps}
              onChange={(e) => setCableTargetTbps(Number(e.target.value))}
              className="w-28 accent-cyan-400 cursor-pointer"
            />
            <span className="text-sm font-mono font-bold text-cyan-400 min-w-[70px]">
              {cableTargetTbps} Tbps
            </span>
          </div>
        </div>
      </div>

      {/* Head-to-Head Comparison Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Modern Subsea Cable Card */}
        <div className="p-5 rounded-xl bg-slate-900/90 border border-cyan-500/40 relative overflow-hidden group hover:border-cyan-400 transition-all">
          <div className="absolute top-0 right-0 px-3 py-1 bg-cyan-500/20 text-cyan-300 text-[10px] font-mono rounded-bl-lg border-l border-b border-cyan-500/30">
            THE REALITY: 1 SUBSEA WIRE
          </div>
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 rounded-lg bg-cyan-500/10 text-cyan-400">
              <Cable className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-white">Transoceanic Fiber System</h4>
              <p className="text-xs text-slate-400">e.g., Amitié / Dunant 16-Fiber Pair</p>
            </div>
          </div>

          <div className="space-y-3 font-mono text-sm">
            <div className="flex justify-between items-center py-1.5 border-b border-slate-800">
              <span className="text-slate-400 flex items-center gap-1.5 text-xs"><Zap className="w-3.5 h-3.5 text-cyan-400" /> Physical Infrastructure</span>
              <span className="font-bold text-cyan-300">1 Single Garden-Hose Cable</span>
            </div>
            <div className="flex justify-between items-center py-1.5 border-b border-slate-800">
              <span className="text-slate-400 flex items-center gap-1.5 text-xs"><Clock className="w-3.5 h-3.5 text-cyan-400" /> Operational Lifespan</span>
              <span className="font-bold text-slate-200">25+ Years (Stationary Seabed)</span>
            </div>
            <div className="flex justify-between items-center py-1.5 border-b border-slate-800">
              <span className="text-slate-400 flex items-center gap-1.5 text-xs"><DollarSign className="w-3.5 h-3.5 text-cyan-400" /> 25-Year Total CapEx</span>
              <span className="font-bold text-emerald-400">${cableCostMillions} Million</span>
            </div>
            <div className="flex justify-between items-center py-1.5">
              <span className="text-slate-400 flex items-center gap-1.5 text-xs"><Zap className="w-3.5 h-3.5 text-cyan-400" /> Atmospheric Interference</span>
              <span className="font-bold text-emerald-400">0.0% (Vacuum inside pure silica)</span>
            </div>
          </div>

          <div className="mt-4 p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-300 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
            Carries {cableTargetTbps} Tbps continuously through solid water without radio spectrum license limits.
          </div>
        </div>

        {/* LEO Satellite Constellation Card */}
        <div className="p-5 rounded-xl bg-slate-900/90 border border-amber-500/40 relative overflow-hidden group hover:border-amber-400 transition-all">
          <div className="absolute top-0 right-0 px-3 py-1 bg-amber-500/20 text-amber-300 text-[10px] font-mono rounded-bl-lg border-l border-b border-amber-500/30">
            THE SATELLITE EQUIVALENT
          </div>
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-400">
              <Satellite className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-white">LEO Constellation Swarm</h4>
              <p className="text-xs text-slate-400">Targeting {cableTargetTbps} Tbps Equivalent</p>
            </div>
          </div>

          <div className="space-y-3 font-mono text-sm">
            <div className="flex justify-between items-center py-1.5 border-b border-slate-800">
              <span className="text-slate-400 flex items-center gap-1.5 text-xs"><Zap className="w-3.5 h-3.5 text-amber-400" /> Satellites in Orbit Needed</span>
              <span className="font-bold text-amber-300">{satellitesNeeded.toLocaleString()} Satellites</span>
            </div>
            <div className="flex justify-between items-center py-1.5 border-b border-slate-800">
              <span className="text-slate-400 flex items-center gap-1.5 text-xs"><Clock className="w-3.5 h-3.5 text-amber-400" /> Orbital Decay / Burnup</span>
              <span className="font-bold text-rose-300">5-Year Lifespan (5x Re-launches)</span>
            </div>
            <div className="flex justify-between items-center py-1.5 border-b border-slate-800">
              <span className="text-slate-400 flex items-center gap-1.5 text-xs"><DollarSign className="w-3.5 h-3.5 text-amber-400" /> 25-Year Constellation Cost</span>
              <span className="font-bold text-rose-400">${satellite25YrCostBillions} Billion</span>
            </div>
            <div className="flex justify-between items-center py-1.5">
              <span className="text-slate-400 flex items-center gap-1.5 text-xs"><ShieldAlert className="w-3.5 h-3.5 text-amber-400" /> Cost Multiplier vs Cable</span>
              <span className="font-bold text-rose-400 font-mono">
                {Math.round((parseFloat(satellite25YrCostBillions) * 1000) / cableCostMillions)}x More Expensive
              </span>
            </div>
          </div>

          <div className="mt-4 p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/20 text-xs text-rose-300 flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 flex-shrink-0" />
            Limited by available Ku/Ka band radio spectrum, atmospheric rain fade, and orbital space congestion.
          </div>
        </div>

      </div>

      <div className="mt-6 pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-400 font-mono gap-2">
        <span>💡 Key Takeaway: Satellites are ideal for remote mobility (planes/ships), but physical fiber optic glass is the only medium capable of mass civilizational throughput.</span>
        <span className="text-cyan-400 font-bold shrink-0">Physics: DWDM Lasers &gt; RF Waves</span>
      </div>
    </div>
  );
}
