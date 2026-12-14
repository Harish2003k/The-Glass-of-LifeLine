import os
from pathlib import Path

# Auto-detect project root whether user is in parent folder or inside the-glass-lifeline
base = Path("the-glass-lifeline") if Path("the-glass-lifeline/package.json").exists() else Path(".")

print(f"🔧 Installing final contest-winning upgrades into: {base.resolve()}")

# 1. Create PersonalFootprintWidget.jsx
footprint_path = base / "src/components/common/PersonalFootprintWidget.jsx"
footprint_path.parent.mkdir(parents=True, exist_ok=True)

footprint_code = r"""import React, { useState } from "react";
import { Sparkles, Video, Cpu, PhoneCall, CreditCard, Mail, Clock, Zap } from "lucide-react";

const DAILY_ACTIVITIES = [
  {
    id: "stream4k",
    label: "30 Mins 4K Video (Netflix/YouTube)",
    icon: Video,
    megabytes: 3500,
    photonsBillions: 14200,
    cableUsed: "Amitié / MAREA / FASTER CDN Edge"
  },
  {
    id: "ai_prompts",
    label: "20 Cloud AI / LLM Queries",
    icon: Cpu,
    megabytes: 45,
    photonsBillions: 185,
    cableUsed: "Grace Hopper / Dunant Hyperscale Trunk"
  },
  {
    id: "zoom_call",
    label: "1 Hour International Video Call",
    icon: PhoneCall,
    megabytes: 1200,
    photonsBillions: 4850,
    cableUsed: "2Africa / SeaMeWe-5 Low-Latency Path"
  },
  {
    id: "finance",
    label: "5 Card Swipes / Venmo / Stock Trades",
    icon: CreditCard,
    megabytes: 2,
    photonsBillions: 8,
    cableUsed: "Apollo / EXA Express Financial Corridor"
  },
  {
    id: "messages",
    label: "100 WhatsApp / iMessage / Emails",
    icon: Mail,
    megabytes: 28,
    photonsBillions: 112,
    cableUsed: "Global Subsea Mesh Backbone"
  }
];

export default function PersonalFootprintWidget() {
  const [selectedIds, setSelectedIds] = useState(["stream4k", "ai_prompts", "finance"]);

  const toggleActivity = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const activeItems = DAILY_ACTIVITIES.filter((a) => selectedIds.includes(a.id));
  const totalMB = activeItems.reduce((sum, a) => sum + a.megabytes, 0);
  const totalPhotonsB = activeItems.reduce((sum, a) => sum + a.photonsBillions, 0);

  // Speed comparison: Modern 400 Tbps subsea cable vs 1858 Telegraph (0.1 words/min ≈ 1 byte every 10 mins)
  const modernTimeMicroseconds = ((totalMB * 8) / 400000000) * 1000000;
  const telegraphYears = Math.max(0.1, (totalMB * 1048576 * 10) / (60 * 24 * 365));

  return (
    <div className="glass-panel rounded-3xl p-6 md:p-8 border border-laser-cyan/30 my-16 max-w-4xl mx-auto shadow-2xl space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-laser-cyan flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5" /> Personal Subsea Telemetry Calculator
          </span>
          <h3 className="font-display text-2xl font-bold text-white mt-1">
            How Much Glass Light Did You Fire Across the Seabed Today?
          </h3>
        </div>
        <span className="text-xs font-mono text-slate-400">
          Click activities below to toggle your daily footprint
        </span>
      </div>

      {/* Activity Toggle Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {DAILY_ACTIVITIES.map((item) => {
          const Icon = item.icon;
          const isSelected = selectedIds.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggleActivity(item.id)}
              className={`p-3.5 rounded-2xl border text-left transition-all flex items-start gap-3 ${
                isSelected
                  ? "bg-laser-cyan/15 border-laser-cyan text-white shadow-[0_0_15px_rgba(0,242,254,0.2)]"
                  : "bg-abyss-950/70 border-slate-800 text-slate-400 hover:border-slate-700"
              }`}
            >
              <div
                className={`p-2 rounded-xl mt-0.5 ${
                  isSelected ? "bg-laser-cyan text-abyss-950" : "bg-slate-800 text-slate-400"
                }`}
              >
                <Icon className="w-4 h-4" />
              </div>
              <div>
                <div className="font-display font-semibold text-xs sm:text-sm leading-snug">
                  {item.label}
                </div>
                <div className="text-[11px] font-mono text-laser-cyan mt-1">
                  {item.megabytes.toLocaleString()} MB • {item.photonsBillions.toLocaleString()}B Photons
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Output Readout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
        <div className="p-4 rounded-2xl bg-abyss-950 border border-slate-800">
          <div className="text-[10px] font-mono uppercase text-slate-400">
            Your Daily Subsea Payload
          </div>
          <div className="font-display text-2xl md:text-3xl font-bold text-white mt-1">
            {(totalMB / 1000).toFixed(2)}{" "}
            <span className="text-sm font-mono text-laser-cyan">GB</span>
          </div>
          <div className="text-xs text-slate-400 mt-1">
            {totalPhotonsB.toLocaleString()} Billion infrared laser pulses
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-abyss-950 border border-laser-cyan/40">
          <div className="text-[10px] font-mono uppercase text-laser-cyan flex items-center gap-1">
            <Zap className="w-3 h-3" /> Time on Modern 400 Tbps Cable
          </div>
          <div className="font-display text-2xl md:text-3xl font-bold text-laser-cyan mt-1">
            {modernTimeMicroseconds.toFixed(1)}{" "}
            <span className="text-sm font-mono">microseconds</span>
          </div>
          <div className="text-xs text-slate-400 mt-1">
            Transmitted across 16 pairs of silica glass
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-abyss-950 border border-amber-400/40">
          <div className="text-[10px] font-mono uppercase text-amber-400 flex items-center gap-1">
            <Clock className="w-3 h-3" /> Time on 1858 Telegraph Cable
          </div>
          <div className="font-display text-2xl md:text-3xl font-bold text-amber-400 mt-1">
            {Math.round(telegraphYears).toLocaleString()}{" "}
            <span className="text-sm font-mono">years</span>
          </div>
          <div className="text-xs text-slate-400 mt-1">
            At 1858 copper telegraph speed (0.1 words/min)
          </div>
        </div>
      </div>
    </div>
  );
}
"""

footprint_path.write_text(footprint_code, encoding="utf-8")
print(f"✅ Created: {footprint_path}")

# 2. Create EconomicShockwaveSimulator.jsx (Cascading Chokepoint Simulator + CSV Exporter)
shockwave_path = base / "src/components/common/EconomicShockwaveSimulator.jsx"
shockwave_code = r"""import React, { useState } from "react";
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
"""

shockwave_path.write_text(shockwave_code, encoding="utf-8")
print(f"✅ Created: {shockwave_path}")

# 3. Wire PersonalFootprintWidget into Act1_TheCloudMyth.jsx
act1_path = base / "src/components/acts/Act1_TheCloudMyth.jsx"
if act1_path.exists():
    act1_code = act1_path.read_text(encoding="utf-8")
    if "PersonalFootprintWidget" not in act1_code:
        act1_code = 'import PersonalFootprintWidget from "../common/PersonalFootprintWidget";\n' + act1_code
        act1_code = act1_code.replace("</section>", "  <PersonalFootprintWidget />\n    </section>")
        act1_path.write_text(act1_code, encoding="utf-8")
        print("✅ Added PersonalFootprintWidget to Act1_TheCloudMyth.jsx")

# 4. Wire EconomicShockwaveSimulator into Act5_PacketSandbox.jsx
act5_path = base / "src/components/acts/Act5_PacketSandbox.jsx"
if act5_path.exists():
    act5_code = act5_path.read_text(encoding="utf-8")
    if "EconomicShockwaveSimulator" not in act5_code:
        act5_code = 'import EconomicShockwaveSimulator from "../common/EconomicShockwaveSimulator";\n' + act5_code
        act5_code = act5_code.replace("<footer", "<EconomicShockwaveSimulator />\n\n        <footer")
        act5_path.write_text(act5_code, encoding="utf-8")
        print("✅ Added EconomicShockwaveSimulator + CSV Exporter to Act5_PacketSandbox.jsx")

# 5. Polish index.html with Custom SVG Favicon & Rich Contest Meta Tags
index_html_path = base / "index.html"
index_html_code = """<!DOCTYPE html>
<html lang="en" class="dark scroll-smooth">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>The Glass Lifeline | Interactive Subsea Data Scrollytelling</title>
    <meta name="description" content="An interactive 3D bathymetric data investigation into the 600 garden-hose-sized subsea fiber-optic cables carrying 99.6% of human civilization." />
    <meta property="og:title" content="The Glass Lifeline | Student Data Scrollytelling Contest" />
    <meta property="og:description" content="Dive 8,000 meters beneath 'The Cloud' to explore the fragile glass wires carrying $10 Trillion a day across the ocean floor." />
    <meta property="og:type" content="website" />
    <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Ccircle cx='32' cy='32' r='30' fill='%23020611' stroke='%2300f2fe' stroke-width='4'/%3E%3Ccircle cx='32' cy='32' r='12' fill='%2300f2fe'/%3E%3C/svg%3E" />
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;700&family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet">
  </head>
  <body class="bg-abyss-950 text-slate-100 antialiased selection:bg-laser-cyan selection:text-abyss-950 overflow-x-hidden">
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
"""
index_html_path.write_text(index_html_code, encoding="utf-8")
print("✅ Updated index.html with custom SVG icon & OpenGraph metadata")
print("\n🎉 ALL FINAL CONTEST ENHANCEMENTS INSTALLED!")
