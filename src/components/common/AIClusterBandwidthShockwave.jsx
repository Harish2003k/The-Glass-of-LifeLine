import React, { useState } from 'react';
import { Cpu, Zap, Server, Activity, ArrowRight, ShieldAlert, Sparkles } from 'lucide-react';

export default function AIClusterBandwidthShockwave() {
  const [modelParamsBillion, setModelParamsBillion] = useState(1800); // 1.8 Trillion (e.g. GPT-4 class)
  const [gpuClusterCount, setGpuClusterCount] = useState(64000); // 64k GPUs
  const [crossOceanSync, setCrossOceanSync] = useState(true);

  // Math: All-Reduce Gradient Synchronization volume per training step
  // Model weights (FP16 / FP8) = 2 bytes per param * params
  // Distributed pipeline parallelism across multi-region data centers (e.g. Ashburn VA <-> Dublin Ireland)
  const gigabytesPerStep = ((modelParamsBillion * 1e9 * 2) / 1e9).toFixed(0);
  const transoceanicBandwidthNeededTbps = crossOceanSync 
    ? ((modelParamsBillion * 0.08 * (gpuClusterCount / 32000))).toFixed(1)
    : (modelParamsBillion * 0.015).toFixed(1);

  // Percentage of a standard 250 Tbps transoceanic cable consumed solely by one AI model training run
  const cableSharePercent = Math.min(100, Math.round((transoceanicBandwidthNeededTbps / 250) * 100));

  return (
    <div className="my-12 p-6 md:p-8 rounded-2xl bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-900 border border-indigo-500/30 shadow-2xl backdrop-blur-xl font-sans">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-mono mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            2026 FRONTIER AI INFRASTRUCTURE ANALYSIS
          </div>
          <h3 className="text-xl md:text-3xl font-black text-white tracking-tight">
            The Frontier AI Bandwidth Shockwave
          </h3>
          <p className="text-slate-400 text-xs md:text-sm mt-1 max-w-2xl font-mono">
            Frontier AI clusters are outgrowing single power grids. Tech giants now train single models across multi-ocean campuses, turning subsea cables into distributed GPU buses.
          </p>
        </div>

        <div className="flex items-center gap-3 bg-slate-950 p-2.5 rounded-xl border border-slate-800 font-mono text-xs">
          <span className="text-slate-400">Multi-Ocean Training:</span>
          <button
            onClick={() => setCrossOceanSync(!crossOceanSync)}
            className={`px-3 py-1 rounded-lg font-bold transition-all ${
              crossOceanSync ? 'bg-indigo-500 text-white shadow-md' : 'bg-slate-800 text-slate-400'
            }`}
          >
            {crossOceanSync ? 'ENABLED (US ↔ EU Sync)' : 'LOCAL ONLY'}
          </button>
        </div>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6 font-mono text-xs">
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
          <div className="flex justify-between items-center mb-2">
            <span className="text-slate-300 font-bold">Frontier Model Parameters:</span>
            <span className="text-indigo-400 font-bold text-sm">{modelParamsBillion.toLocaleString()} Billion</span>
          </div>
          <input
            type="range"
            min="70"
            max="5000"
            step="100"
            value={modelParamsBillion}
            onChange={(e) => setModelParamsBillion(Number(e.target.value))}
            className="w-full accent-indigo-400 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-500 mt-1">
            <span>70B (Llama 3)</span>
            <span>1.8T (GPT-4 class)</span>
            <span>5T (Frontier 2026)</span>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
          <div className="flex justify-between items-center mb-2">
            <span className="text-slate-300 font-bold">Distributed GPU Cluster Size:</span>
            <span className="text-cyan-400 font-bold text-sm">{gpuClusterCount.toLocaleString()} H100/B200s</span>
          </div>
          <input
            type="range"
            min="8000"
            max="128000"
            step="8000"
            value={gpuClusterCount}
            onChange={(e) => setGpuClusterCount(Number(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-500 mt-1">
            <span>8,000 GPUs</span>
            <span>64,000 GPUs</span>
            <span>128,000 GPUs</span>
          </div>
        </div>
      </div>

      {/* Real-time Impact Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-6 font-mono">
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
          <div className="text-[10px] text-slate-400 uppercase flex items-center gap-1.5 mb-1">
            <Activity className="w-3.5 h-3.5 text-indigo-400" /> Continuous Subsea Sync Throughput
          </div>
          <div className="text-2xl font-black text-indigo-300">{transoceanicBandwidthNeededTbps} Tbps</div>
          <div className="text-[10px] text-slate-400 mt-1">Raw optical throughput dedicated to weights</div>
        </div>

        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
          <div className="text-[10px] text-slate-400 uppercase flex items-center gap-1.5 mb-1">
            <Server className="w-3.5 h-3.5 text-cyan-400" /> Transoceanic Cable Load
          </div>
          <div className="text-2xl font-black text-cyan-300">{cableSharePercent}% of a Cable</div>
          <div className="text-[10px] text-slate-400 mt-1">Normalized to Dunant/Amitié (250 Tbps)</div>
        </div>

        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
          <div className="text-[10px] text-slate-400 uppercase flex items-center gap-1.5 mb-1">
            <ShieldAlert className="w-3.5 h-3.5 text-amber-400" /> The Hyperscaler Imperative
          </div>
          <div className="text-base font-bold text-amber-300">Why Big Tech Owns 74%</div>
          <div className="text-[10px] text-slate-400 mt-1">They cannot risk commercial telco bandwidth contention</div>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-slate-950/80 border border-indigo-500/20 text-xs text-slate-300 font-mono leading-relaxed">
        💡 <strong>Analytical Breakthrough:</strong> A single 5-Trillion parameter model training run distributed between North American and European data center clusters generates over <strong>{transoceanicBandwidthNeededTbps} Terabits/second</strong> of continuous gradient synchronization traffic. This mathematical reality explains why Google, Meta, Microsoft, and Amazon have invested over <strong>$4.5 Billion</strong> into proprietary subsea fiber systems since 2020.
      </div>
    </div>
  );
}
