import React, { useState } from "react";
import { GLOBAL_CHOKEPOINTS } from "../../data/chokepointsData";
import { AlertOctagon, Download, TrendingDown, RotateCcw, Check } from "lucide-react";

export default function EconomicShockwaveSimulator() {
  const [severedIds, setSeveredIds] = useState(["bab-el-mandeb"]);
  const [downloaded, setDownloaded] = useState(false);

  const toggleChokepoint = (id) => {
    setSeveredIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const activeSevered = GLOBAL_CHOKEPOINTS.filter((cp) => severedIds.includes(cp.id));
  const totalCablesCut = activeSevered.reduce((sum, cp) => sum + cp.cableCount, 0);
  const globalCapacityLostPct = Math.min(
    96,
    activeSevered.reduce((sum, cp) => sum + cp.globalTrafficSharePercent, 0)
  );
  // $10 Trillion/day global financial volume -> ~$416 Billion/hour
  const hourlyFinancialDisruptionBillions = +(
    (globalCapacityLostPct / 100) *
    185.4
  ).toFixed(1);

  // Generate and download clean CSV dataset for Contest Judges
  const handleDownloadCSV = () => {
    const headers = [
      "Chokepoint_ID,Name,Region,Active_Cables,Global_Traffic_Share_Pct,Euro_Asia_Share_Pct,Avg_Depth_Meters,Risk_Level"
    ];
    const rows = GLOBAL_CHOKEPOINTS.map(
      (cp) =>
        `"${cp.id}","${cp.name}","${cp.region}",${cp.cableCount},${cp.globalTrafficSharePercent},${cp.euroAsiaTrafficPercent},${cp.avgDepthMeters},"${cp.riskLevel}"`
    );
    const csvContent = "data:text/csv;charset=utf-8," + [headers, ...rows].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "the_glass_lifeline_chokepoints_dataset.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <div className="p-6 rounded-2xl bg-abyss-950/90 border border-slate-800 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-laser-crimson flex items-center gap-1.5">
            <AlertOctagon className="w-3.5 h-3.5" /> Multi-Chokepoint Cascading Stress Test
          </span>
          <h4 className="font-display text-xl font-bold text-white mt-0.5">
            Simulate a Coordinated Global Chokepoint Blackout
          </h4>
        </div>

        {/* Download Raw CSV Data Button for Judges */}
        <button
          type="button"
          onClick={handleDownloadCSV}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-laser-cyan/15 hover:bg-laser-cyan/25 text-laser-cyan border border-laser-cyan/40 font-mono text-xs transition shrink-0"
        >
          {downloaded ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span>CSV Dataset Downloaded!</span>
            </>
          ) : (
            <>
              <Download className="w-3.5 h-3.5" />
              <span>Export Raw Dataset (.CSV)</span>
            </>
          )}
        </button>
      </div>

      {/* Chokepoint Toggle Pills */}
      <div className="space-y-2">
        <div className="text-xs font-mono text-slate-400">
          Click maritime bottlenecks below to sever or restore their subsea cables:
        </div>
        <div className="flex flex-wrap gap-2">
          {GLOBAL_CHOKEPOINTS.map((cp) => {
            const isCut = severedIds.includes(cp.id);
            return (
              <button
                key={cp.id}
                type="button"
                onClick={() => toggleChokepoint(cp.id)}
                className={`px-3.5 py-2 rounded-xl font-mono text-xs transition border flex items-center gap-2 ${
                  isCut
                    ? "bg-laser-crimson/20 border-laser-crimson text-white shadow-[0_0_15px_rgba(255,42,95,0.3)]"
                    : "bg-abyss-900 border-slate-800 text-slate-400 hover:text-white"
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    isCut ? "bg-laser-crimson animate-ping" : "bg-emerald-400"
                  }`}
                />
                <span>{cp.name}</span>
                <span className="text-[10px] opacity-75">({cp.cableCount} cables)</span>
              </button>
            );
          })}

          {severedIds.length > 0 && (
            <button
              type="button"
              onClick={() => setSeveredIds([])}
              className="px-3 py-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white font-mono text-xs flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" /> Restore All
            </button>
          )}
        </div>
      </div>

      {/* Macroeconomic Impact Readout */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-abyss-900 border border-slate-800">
          <div className="text-[10px] font-mono uppercase text-slate-400">
            Total Trunk Cables Severed
          </div>
          <div className="font-display text-2xl font-bold text-laser-crimson mt-1">
            {totalCablesCut} <span className="text-xs font-mono text-slate-400">/ ~600 global</span>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-abyss-900 border border-slate-800">
          <div className="text-[10px] font-mono uppercase text-slate-400">
            Intercontinental Capacity Offline
          </div>
          <div className="font-display text-2xl font-bold text-amber-400 mt-1">
            {globalCapacityLostPct}% <span className="text-xs font-mono text-slate-400">rerouted/dropped</span>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-abyss-900 border border-laser-crimson/40">
          <div className="text-[10px] font-mono uppercase text-laser-crimson flex items-center gap-1">
            <TrendingDown className="w-3.5 h-3.5" /> Est. SWIFT / Trade Disruption
          </div>
          <div className="font-display text-2xl font-bold text-white mt-1">
            ${hourlyFinancialDisruptionBillions}B{" "}
            <span className="text-xs font-mono text-laser-crimson">/ hour</span>
          </div>
        </div>
      </div>
    </div>
  );
}
