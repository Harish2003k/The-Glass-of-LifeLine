from pathlib import Path

# 1. Create SubseaIntelligenceLab.jsx
lab_path = Path("src/components/common/SubseaIntelligenceLab.jsx")
lab_path.parent.mkdir(parents=True, exist_ok=True)

lab_code = r"""import React, { useState } from "react";
import { Eye, ShieldAlert, Sparkles, CheckCircle2, Sliders, Zap, Crosshair } from "lucide-react";

export default function SubseaIntelligenceLab() {
  const [activeTab, setActiveTab] = useState("splicing"); // "splicing" | "macrobend"

  // Fiber Splicing Simulation State
  const [alignX, setAlignX] = useState(18); // offset in microns
  const [alignY, setAlignY] = useState(-14);
  const [isSpliced, setIsSpliced] = useState(false);

  // Optical Macrobend Wiretap State
  const [bendRadiusMm, setBendRadiusMm] = useState(45); // Safe is >30mm, Tap is 8mm-15mm

  // Tolerance check: if both offsets are within +/- 2 microns, alignment is locked
  const isAligned = Math.abs(alignX) <= 2 && Math.abs(alignY) <= 2;

  const handleFusionArc = () => {
    if (isAligned) {
      setIsSpliced(true);
    }
  };

  const handleResetSplicer = () => {
    setAlignX(16);
    setAlignY(-12);
    setIsSpliced(false);
  };

  // Macrobend leak calculation (photons leaking out due to critical angle violation)
  const isLeaking = bendRadiusMm < 22;
  const leakPercent = Math.max(0, Math.min(100, Math.round(((22 - bendRadiusMm) / 16) * 100)));
  const detectedByNoc = leakPercent > 35; // Too much loss triggers carrier alarms

  return (
    <div className="glass-panel rounded-3xl p-6 md:p-8 border border-laser-cyan/30 my-16 max-w-4xl mx-auto shadow-2xl space-y-6">
      {/* Header & Mode Switcher */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-laser-cyan flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-amber-400" /> Subsea Forensics & Intelligence Lab
          </span>
          <h3 className="font-display text-2xl font-bold text-white mt-1">
            Tactile Optical Forensics: Splicing & Espionage
          </h3>
        </div>

        <div className="flex items-center gap-2 bg-abyss-950 p-1 rounded-xl border border-slate-800 text-xs font-mono">
          <button
            onClick={() => setActiveTab("splicing")}
            className={`px-3 py-1.5 rounded-lg transition ${
              activeTab === "splicing"
                ? "bg-laser-cyan text-abyss-950 font-bold shadow-[0_0_12px_#00f2fe]"
                : "text-slate-400 hover:text-white"
            }`}
          >
            🔬 125µm Splicing Microscope
          </button>
          <button
            onClick={() => setActiveTab("macrobend")}
            className={`px-3 py-1.5 rounded-lg transition ${
              activeTab === "macrobend"
                ? "bg-amber-400 text-abyss-950 font-bold shadow-[0_0_12px_#ff9a00]"
                : "text-slate-400 hover:text-white"
            }`}
          >
            🕵️ Optical Macrobend Wiretap
          </button>
        </div>
      </div>

      {/* MODE 1: 125-Micron Cleanroom Fusion Splicer Challenge */}
      {activeTab === "splicing" && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* Left: Microscope Crosshair Screen */}
          <div className="md:col-span-7 flex flex-col items-center">
            <div className="relative w-full max-w-[320px] aspect-square rounded-2xl bg-abyss-950 border-2 border-slate-700 overflow-hidden shadow-inner flex items-center justify-center">
              {/* Microscope Reticle Grid */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(0,0,0,0.85)_100%)] pointer-events-none" />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-full h-[1px] bg-emerald-500/30" />
                <div className="h-full w-[1px] bg-emerald-500/30 absolute" />
                <div className="w-24 h-24 rounded-full border border-emerald-500/30 absolute" />
                <div className="w-10 h-10 rounded-full border border-emerald-400/60 absolute" />
              </div>

              {/* Left Fixed Fiber Core */}
              <div
                className="absolute left-0 w-[45%] h-14 bg-gradient-to-r from-slate-600 via-sky-400/80 to-laser-cyan flex items-center justify-end rounded-r-sm"
                style={{
                  boxShadow: isSpliced ? "0 0 25px #00f2fe" : "none"
                }}
              >
                <div className="w-2 h-2 rounded-full bg-white shadow-[0_0_10px_#ffffff]" />
              </div>

              {/* Right Movable Fiber Core (Controlled by user dials) */}
              <div
                className="absolute right-0 w-[45%] h-14 bg-gradient-to-l from-slate-600 via-sky-400/80 to-laser-cyan flex items-center justify-start rounded-l-sm transition-all duration-75"
                style={{
                  transform: `translate(${alignX * 2}px, ${alignY * 2}px)`,
                  boxShadow: isSpliced ? "0 0 25px #00f2fe" : "none"
                }}
              >
                <div className="w-2 h-2 rounded-full bg-white shadow-[0_0_10px_#ffffff]" />
              </div>

              {/* Fusion Arc Lightning Effect */}
              {isSpliced && (
                <div className="absolute z-20 flex flex-col items-center justify-center animate-pulse">
                  <div className="w-8 h-8 rounded-full bg-white/90 shadow-[0_0_35px_#ffffff,0_0_60px_#00f2fe]" />
                  <span className="text-[10px] font-mono font-bold text-laser-cyan bg-abyss-950/90 px-2 py-0.5 rounded border border-laser-cyan mt-2">
                    FIBER CORE FUSED • 400 TBPS RESTORED
                  </span>
                </div>
              )}

              {/* On-Screen Status Badge */}
              <div className="absolute top-3 left-3 text-[10px] font-mono bg-black/70 px-2 py-1 rounded text-emerald-400 border border-emerald-500/30">
                MAG: 400X • CORE: 125µm
              </div>
            </div>
          </div>

          {/* Right: Tactile Micro-Adjustment Dials */}
          <div className="md:col-span-5 space-y-4">
            <div className="space-y-1">
              <h4 className="font-display text-lg font-bold text-white flex items-center gap-2">
                <Crosshair className="w-4 h-4 text-laser-cyan" /> Sub-Micron Alignment Task
              </h4>
              <p className="text-xs text-slate-300">
                Use the X/Y micrometers below to align the broken optical fiber ends within{" "}
                <strong className="text-white">±2 microns</strong>, then trigger the 5,000°C electric fusion arc.
              </p>
            </div>

            {/* X-Axis Slider */}
            <div className="space-y-1.5 p-3 rounded-xl bg-abyss-950 border border-slate-800">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-400">X-Axis Micrometer Offset:</span>
                <span className={Math.abs(alignX) <= 2 ? "text-emerald-400 font-bold" : "text-amber-400"}>
                  {alignX > 0 ? `+${alignX}` : alignX} µm
                </span>
              </div>
              <input
                type="range"
                min="-20"
                max="20"
                disabled={isSpliced}
                value={alignX}
                onChange={(e) => setAlignX(parseInt(e.target.value, 10))}
                className="w-full accent-laser-cyan cursor-pointer"
              />
            </div>

            {/* Y-Axis Slider */}
            <div className="space-y-1.5 p-3 rounded-xl bg-abyss-950 border border-slate-800">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-400">Y-Axis Micrometer Offset:</span>
                <span className={Math.abs(alignY) <= 2 ? "text-emerald-400 font-bold" : "text-amber-400"}>
                  {alignY > 0 ? `+${alignY}` : alignY} µm
                </span>
              </div>
              <input
                type="range"
                min="-20"
                max="20"
                disabled={isSpliced}
                value={alignY}
                onChange={(e) => setAlignY(parseInt(e.target.value, 10))}
                className="w-full accent-laser-cyan cursor-pointer"
              />
            </div>

            {/* Fusion Arc Button */}
            {!isSpliced ? (
              <button
                onClick={handleFusionArc}
                disabled={!isAligned}
                className={`w-full py-3 rounded-xl font-mono text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all border ${
                  isAligned
                    ? "bg-laser-cyan text-abyss-950 font-bold border-laser-cyan shadow-[0_0_20px_#00f2fe] hover:scale-[1.02]"
                    : "bg-slate-900 text-slate-500 border-slate-800 cursor-not-allowed"
                }`}
              >
                <Zap className="w-4 h-4 fill-current" />
                {isAligned ? "Trigger 5,000°C Electric Fusion Arc" : "Align Cores Within ±2µm to Weld"}
              </button>
            ) : (
              <button
                onClick={handleResetSplicer}
                className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-mono text-xs uppercase tracking-wider transition border border-slate-700"
              >
                Reset Splicing Challenge
              </button>
            )}
          </div>
        </div>
      )}

      {/* MODE 2: Optical Macrobend Wiretap Physics Simulator */}
      {activeTab === "macrobend" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            {/* Visual Glass Bending Canvas representation */}
            <div className="md:col-span-6 p-5 rounded-2xl bg-abyss-950 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-amber-400 flex items-center gap-1.5">
                  <Eye className="w-4 h-4" /> Macrobending Physics Model
                </span>
                <span className="text-slate-400">Bend Radius: {bendRadiusMm} mm</span>
              </div>

              {/* Dynamic SVG Fiber Bending */}
              <svg viewBox="0 0 320 160" className="w-full h-auto overflow-visible select-none">
                {/* Core Laser Path with Dynamic Curve */}
                <path
                  d={`M 20 80 Q 160 ${80 - (50 - bendRadiusMm) * 1.6} 300 80`}
                  fill="none"
                  stroke={isLeaking ? "#ff9a00" : "#00f2fe"}
                  strokeWidth="8"
                  strokeLinecap="round"
                  className="transition-all duration-150"
                  style={{
                    filter: isLeaking
                      ? "drop-shadow(0 0 10px #ff9a00)"
                      : "drop-shadow(0 0 12px #00f2fe)"
                  }}
                />

                {/* Leaking Photons escaping when bent beyond critical angle */}
                {isLeaking && (
                  <g className="animate-pulse">
                    {[130, 150, 170, 190].map((x) => (
                      <circle
                        key={x}
                        cx={x}
                        cy={80 - (50 - bendRadiusMm) * 1.6 - 15}
                        r="3.5"
                        fill="#ff2a5f"
                        style={{ filter: "drop-shadow(0 0 8px #ff2a5f)" }}
                      />
                    ))}
                    <text
                      x="160"
                      y={80 - (50 - bendRadiusMm) * 1.6 - 28}
                      textAnchor="middle"
                      className="fill-laser-crimson text-[10px] font-mono font-bold"
                    >
                      ⚠️ PHOTON LEAKAGE (SNEL'S LAW BREACHED)
                    </text>
                  </g>
                )}
              </svg>

              <div className="text-xs font-mono text-slate-400 flex justify-between">
                <span>0mm (Extreme Pinch)</span>
                <span className="text-slate-200">Optimal: &gt; 35mm</span>
                <span>50mm (Straight)</span>
              </div>
            </div>

            {/* Slider & Intelligence Dossier */}
            <div className="md:col-span-6 space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-mono uppercase text-slate-400 flex justify-between">
                  <span>Adjust Subsea Fiber Bend Tool:</span>
                  <span className="text-laser-cyan font-bold">{bendRadiusMm} mm radius</span>
                </label>
                <input
                  type="range"
                  min="6"
                  max="50"
                  value={bendRadiusMm}
                  onChange={(e) => setBendRadiusMm(parseInt(e.target.value, 10))}
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>

              {/* Status telemetry boxes */}
              <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                <div className="p-3 rounded-xl bg-abyss-950 border border-slate-800">
                  <div className="text-slate-400 text-[10px] uppercase">Light Extracted</div>
                  <div className={`font-display text-2xl font-bold mt-0.5 ${isLeaking ? "text-amber-400" : "text-slate-500"}`}>
                    {leakPercent}%
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5">
                    {isLeaking ? "High-gain photodiode recording" : "Total Internal Reflection intact"}
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-abyss-950 border border-slate-800">
                  <div className="text-slate-400 text-[10px] uppercase">Carrier NOC Alarm</div>
                  <div className={`font-display text-2xl font-bold mt-0.5 ${detectedByNoc ? "text-laser-crimson" : "text-emerald-400"}`}>
                    {detectedByNoc ? "DETECTED!" : "STEALTH (UNDETECTED)"}
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5">
                    {detectedByNoc ? "dB attenuation triggered alarm" : "Decibel loss below carrier threshold"}
                  </div>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed bg-abyss-950/70 p-3 rounded-xl border border-slate-800">
                <strong>How Subsea Espionage Works:</strong> By bending the fiber slightly (10mm–18mm), a spy submarine can extract ~2% of the laser photons without snapping the glass or dropping total decibels enough to trip shore-station optical sensors.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
"""

lab_path.write_text(lab_code, encoding="utf-8")
print(f"✅ Created: {lab_path}")

# 2. Update Act4_SeveredLine.jsx to include SubseaIntelligenceLab
act4_path = Path("src/components/acts/Act4_SeveredLine.jsx")
if act4_path.exists():
    content = act4_path.read_text(encoding="utf-8")
    if "SubseaIntelligenceLab" not in content:
        # Add import
        content = "import SubseaIntelligenceLab from \"../common/SubseaIntelligenceLab\";\n" + content
        # Insert before </section>
        content = content.replace("</section>", "  {/* Subsea Intelligence & Tactile Splicing Lab */}\n      <SubseaIntelligenceLab />\n    </section>")
        act4_path.write_text(content, encoding="utf-8")
        print("✅ Embedded SubseaIntelligenceLab into Act4_SeveredLine.jsx")

print("\n🚀 Championship upgrades successfully installed!")
