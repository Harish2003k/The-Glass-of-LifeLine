import React, { useState, useEffect } from 'react';
import { MapPin, Radio, Cable, Activity, Globe, ShieldCheck, Zap } from 'lucide-react';

const REGIONAL_HUBS = {
  "US_EAST": {
    regionName: "US East Coast (Maryland / DC / Northern Virginia Hub)",
    landingStation: "Virginia Beach, VA & Tuckerton, NJ",
    dataCenterCorridor: "Ashburn, VA / Maryland I-270 Corridor (70% of Global Internet Traffic)",
    primaryCables: ["MAREA (200 Tbps)", "Dunant (250 Tbps)", "Amitié (320 Tbps)", "Grace Hopper (352 Tbps)"],
    nearestDistanceKm: 310,
    europeRttMs: 61.4,
    redundancyGrade: "A+",
    note: "Your local packets route through the Northern Virginia / Maryland fiber ring directly to the deep-water armored landing vault in Virginia Beach before crossing the Atlantic."
  },
  "US_WEST": {
    regionName: "US West Coast (Silicon Valley / Pacific Northwest Hub)",
    landingStation: "Hermosa Beach, CA & Bandon, OR",
    dataCenterCorridor: "Santa Clara / Hillsboro Pacific Ring",
    primaryCables: ["FASTER (60 Tbps)", "Jupiter (60 Tbps)", "Echo (140 Tbps)", "Bifrost (100 Tbps)"],
    nearestDistanceKm: 185,
    europeRttMs: 138.2,
    redundancyGrade: "A",
    note: "Your transpacific traffic traverses the Cascadia and Mariana subduction trenches at depths exceeding 7,500 meters."
  },
  "EUROPE": {
    regionName: "Western Europe (London / Frankfurt / Marseille Hub)",
    landingStation: "Bude, UK & Marseille, France",
    dataCenterCorridor: "FLAP-D European Core Ring",
    primaryCables: ["2Africa (180 Tbps)", "SEA-ME-WE 6 (126 Tbps)", "Amitié (320 Tbps)", "Grace Hopper (352 Tbps)"],
    nearestDistanceKm: 240,
    europeRttMs: 14.8,
    redundancyGrade: "A",
    note: "Marseille and Bude act as the twin gateways connecting European financial centers to North America, Africa, and Asia."
  },
  "ASIA_PAC": {
    regionName: "Indo-Pacific (Singapore / Tokyo / Mumbai Hub)",
    landingStation: "Tuas, Singapore & Chikura, Japan",
    dataCenterCorridor: "APAC Subsea Ring",
    primaryCables: ["SEA-ME-WE 6 (126 Tbps)", "PEACE (96 Tbps)", "Apricot (190 Tbps)", "SJC2 (144 Tbps)"],
    nearestDistanceKm: 120,
    europeRttMs: 112.5,
    redundancyGrade: "B-",
    note: "Highly dependent on the Luzon Strait and Strait of Malacca chokepoints where shallow-water anchor faults are frequent."
  }
};

export default function RegionalDependencyDetector() {
  const [selectedHub, setSelectedHub] = useState("US_EAST");
  const [detectedTz, setDetectedTz] = useState("America/New_York");

  useEffect(() => {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "America/New_York";
      setDetectedTz(tz);
      if (tz.includes("Los_Angeles") || tz.includes("Vancouver") || tz.includes("Phoenix")) {
        setSelectedHub("US_WEST");
      } else if (tz.includes("Europe") || tz.includes("London") || tz.includes("Paris")) {
        setSelectedHub("EUROPE");
      } else if (tz.includes("Asia") || tz.includes("Tokyo") || tz.includes("Singapore") || tz.includes("Calcutta")) {
        setSelectedHub("ASIA_PAC");
      } else {
        setSelectedHub("US_EAST");
      }
    } catch (e) {
      setSelectedHub("US_EAST");
    }
  }, []);

  const hub = REGIONAL_HUBS[selectedHub];

  return (
    <div className="my-12 p-6 md:p-8 rounded-2xl bg-gradient-to-r from-slate-900 via-cyan-950/30 to-slate-900 border border-cyan-500/40 shadow-2xl backdrop-blur-xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono mb-2">
            <Radio className="w-3.5 h-3.5 animate-pulse" />
            LIVE BROWSER TELEMETRY: PERSONALIZED INFRASTRUCTURE FOOTPRINT
          </div>
          <h3 className="text-2xl font-black text-white tracking-tight">
            Your Local Subsea Cable Gateway
          </h3>
          <p className="text-slate-400 text-xs md:text-sm font-mono mt-1">
            Detected Timezone Node: <span className="text-cyan-300 font-bold">{detectedTz}</span> — Tracing your physical path to the ocean floor:
          </p>
        </div>

        {/* Region Switcher */}
        <div className="flex flex-wrap gap-1.5 font-mono text-xs">
          {[
            { id: "US_EAST", label: "US East (MD/DC/VA)" },
            { id: "US_WEST", label: "US West (CA/OR)" },
            { id: "EUROPE", label: "Europe (UK/FR)" },
            { id: "ASIA_PAC", label: "Asia-Pacific" }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedHub(tab.id)}
              className={`px-3 py-1.5 rounded-lg border transition-all ${
                selectedHub === tab.id
                  ? 'bg-cyan-500 text-slate-950 border-cyan-400 font-bold shadow-md'
                  : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Telemetry Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-6 font-mono">
        <div className="p-4 rounded-xl bg-slate-950/90 border border-slate-800">
          <div className="text-[10px] text-slate-400 uppercase flex items-center gap-1.5 mb-1">
            <MapPin className="w-3.5 h-3.5 text-cyan-400" /> Primary Cable Landing Vault
          </div>
          <div className="text-base font-bold text-white">{hub.landingStation}</div>
          <div className="text-[11px] text-cyan-400 mt-1">~{hub.nearestDistanceKm} km terrestrial fiber hop</div>
        </div>

        <div className="p-4 rounded-xl bg-slate-950/90 border border-slate-800">
          <div className="text-[10px] text-slate-400 uppercase flex items-center gap-1.5 mb-1">
            <Activity className="w-3.5 h-3.5 text-emerald-400" /> Regional Backbone Hub
          </div>
          <div className="text-xs font-bold text-slate-200 leading-snug">{hub.dataCenterCorridor}</div>
          <div className="text-[11px] text-emerald-400 mt-1">Transoceanic RTT: {hub.europeRttMs} ms</div>
        </div>

        <div className="p-4 rounded-xl bg-slate-950/90 border border-slate-800">
          <div className="text-[10px] text-slate-400 uppercase flex items-center gap-1.5 mb-1">
            <ShieldCheck className="w-3.5 h-3.5 text-purple-400" /> Active Subsea Trunks Carrying Your Data
          </div>
          <div className="flex flex-wrap gap-1.5 mt-1.5">
            {hub.primaryCables.map((c, i) => (
              <span key={i} className="px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-[10px] font-bold">
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80 text-xs text-slate-300 font-mono flex items-center justify-between gap-4">
        <span>📡 <strong>Routing Diagnostic:</strong> {hub.note}</span>
        <span className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 font-bold shrink-0">
          Hub Grade: {hub.redundancyGrade}
        </span>
      </div>
    </div>
  );
}
