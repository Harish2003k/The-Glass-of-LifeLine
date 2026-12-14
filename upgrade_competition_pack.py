import os

print("🚀 Injecting Competition-Winning Upgrades into The Glass Lifeline...")

# 1. Create Satellite Paradox Calculator Component
satellite_code = '''import React, { useState } from 'react';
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
'''

with open("src/components/common/SatelliteParadoxCalculator.jsx", "w", encoding="utf-8") as f:
    f.write(satellite_code)
print("  ✓ Created SatelliteParadoxCalculator.jsx")


# 2. Create Historical Morse-to-Laser Slider Component
morse_code = '''import React, { useState } from 'react';
import { History, Sparkles, Send, Volume2, ArrowRight } from 'lucide-react';

export default function HistoricalMorseSlider() {
  const [yearProgress, setYearProgress] = useState(100); // 0 = 1858, 100 = 2026

  // Interpolation points
  // 1858: 0.1 words/min (0.0000000001 Gbps)
  // 1956: TAT-1 (36 voice channels)
  // 1988: TAT-8 (First fiber optic, 280 Mbps)
  // 2026: Amitie / Dunant (250,000,000 Mbps = 250 Tbps)
  const is1858 = yearProgress < 20;
  const is1956 = yearProgress >= 20 && yearProgress < 50;
  const is1988 = yearProgress >= 50 && yearProgress < 85;
  const isModern = yearProgress >= 85;

  const getEraData = () => {
    if (is1858) {
      return {
        year: '1858',
        name: 'The First Atlantic Telegraph Cable',
        tech: 'Single Copper Core + Gutta-Percha Tree Sap Insulation',
        speed: '0.1 words / minute (~0.07 bits/sec)',
        timeForLibraryOfCongress: '3.8 Million Years',
        humanEvent: "Queen Victoria's 98-word telegram to President Buchanan took 16.5 hours to transmit.",
        signalType: 'Manual Morse Code Keying',
        color: 'from-amber-700 to-amber-900 border-amber-500/40 text-amber-300'
      };
    } else if (is1956) {
      return {
        year: '1956',
        name: 'TAT-1 (First Transatlantic Coaxial Telephone Cable)',
        tech: 'Dual Coaxial Copper with Flexible Vacuum Tube Repeaters',
        speed: '36 Simultaneous Analog Voice Calls (~288 kbps)',
        timeForLibraryOfCongress: '8.4 Years',
        humanEvent: 'Allowed the famous Cold War Moscow-Washington DC "Red Phone" hotline.',
        signalType: 'Analog Frequency Division Multiplexing',
        color: 'from-blue-800 to-indigo-950 border-blue-500/40 text-blue-300'
      };
    } else if (is1988) {
      return {
        year: '1988',
        name: 'TAT-8 (First Transoceanic Fiber Optic Cable)',
        tech: '1.3 µm Infrared Lasers through 2 Live Fiber Pairs',
        speed: '280 Megabits / sec (40,000 voice channels)',
        timeForLibraryOfCongress: '4.2 Days',
        humanEvent: 'Enabled the explosive early expansion of the global World Wide Web.',
        signalType: 'Digital Pulsed Infrared Laser Light',
        color: 'from-purple-800 to-slate-950 border-purple-500/40 text-purple-300'
      };
    } else {
      return {
        year: '2026',
        name: 'Modern Spatial Division Multiplexing (SDM) Cable',
        tech: '16+ Fiber Pairs, C+L Band DWDM, Coherent Optical DSPs',
        speed: '250 Terabits / sec (250,000,000 Mbps)',
        timeForLibraryOfCongress: '0.04 Seconds (Instantaneous)',
        humanEvent: 'Transmits 4K streaming, AI weights, and $10T in financial trades daily.',
        signalType: '100+ Laser Frequencies Multiplexed in Single Strand',
        color: 'from-cyan-900 to-blue-950 border-cyan-400 text-cyan-300'
      };
    }
  };

  const era = getEraData();

  return (
    <div className="my-10 p-6 md:p-8 rounded-2xl bg-slate-900/90 border border-slate-700/80 shadow-2xl">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2.5 rounded-lg bg-blue-500/10 text-cyan-400">
          <History className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            165 Years of Bandwidth: The 16-Hour Transformation
          </h3>
          <p className="text-slate-400 text-xs md:text-sm">
            Drag the time slider to experience how humanity compressed 16 hours of Morse code into 40 milliseconds.
          </p>
        </div>
      </div>

      {/* Slider Controls */}
      <div className="my-6 p-4 rounded-xl bg-slate-950/80 border border-slate-800">
        <div className="flex justify-between items-center text-xs font-mono text-slate-400 mb-2">
          <span className={is1858 ? 'text-amber-400 font-bold' : ''}>1858 (Morse)</span>
          <span className={is1956 ? 'text-blue-400 font-bold' : ''}>1956 (TAT-1 Copper)</span>
          <span className={is1988 ? 'text-purple-400 font-bold' : ''}>1988 (TAT-8 Fiber)</span>
          <span className={isModern ? 'text-cyan-400 font-bold' : ''}>2026 (SDM Laser)</span>
        </div>
        <input 
          type="range"
          min="0"
          max="100"
          value={yearProgress}
          onChange={(e) => setYearProgress(Number(e.target.value))}
          className="w-full h-2.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
        />
      </div>

      {/* Active Era Detail Box */}
      <div className={`p-6 rounded-xl bg-gradient-to-br ${era.color} border transition-all duration-300`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4 pb-4 border-b border-white/10">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider opacity-80">Milestone System</span>
            <h4 className="text-2xl font-bold text-white">{era.year}: {era.name}</h4>
          </div>
          <div className="text-left md:text-right">
            <span className="text-xs font-mono uppercase tracking-wider opacity-80">Effective Speed</span>
            <div className="text-lg md:text-xl font-mono font-bold text-white">{era.speed}</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
          <div className="space-y-1.5">
            <div className="opacity-70">Physical Architecture:</div>
            <div className="text-white font-medium text-sm">{era.tech}</div>
          </div>
          <div className="space-y-1.5">
            <div className="opacity-70">Time to transmit Library of Congress (10 TB):</div>
            <div className="text-white font-bold text-sm bg-black/30 p-2 rounded border border-white/10">
              ⚡ {era.timeForLibraryOfCongress}
            </div>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-white/10 text-xs text-white/90 italic flex items-center gap-2">
          <ArrowRight className="w-4 h-4 flex-shrink-0 text-cyan-400" />
          <span>{era.humanEvent}</span>
        </div>
      </div>
    </div>
  );
}
'''

with open("src/components/common/HistoricalMorseSlider.jsx", "w", encoding="utf-8") as f:
    f.write(morse_code)
print("  ✓ Created HistoricalMorseSlider.jsx")


# 3. Create Keyboard Shortcuts HUD overlay
keyboard_hud = '''import React, { useState, useEffect } from 'react';
import { Keyboard, X, Sparkles, Navigation } from 'lucide-react';

export default function JudgeKeyboardHUD({ onJumpToAct }) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === '?') {
        setIsOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setIsOpen(false);
      } else if (['1', '2', '3', '4', '5'].includes(e.key)) {
        if (onJumpToAct) {
          onJumpToAct(parseInt(e.key, 10));
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onJumpToAct]);

  return (
    <>
      {/* Floating trigger badge */}
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 px-3 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/80 text-slate-300 hover:text-white hover:border-cyan-500/50 shadow-lg text-xs font-mono flex items-center gap-2 transition-all backdrop-blur-md group"
        title="View Judge Keyboard Navigation Shortcuts"
      >
        <Keyboard className="w-3.5 h-3.5 text-cyan-400 group-hover:rotate-12 transition-transform" />
        <span>Shortcuts <kbd className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-[10px] text-cyan-300">?</kbd></span>
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="w-full max-w-md p-6 rounded-2xl bg-slate-900 border border-cyan-500/40 shadow-2xl relative">
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2.5 mb-4">
              <Navigation className="w-5 h-5 text-cyan-400" />
              <h3 className="text-lg font-bold text-white font-mono">Judge Command Deck</h3>
            </div>

            <p className="text-xs text-slate-400 mb-4">
              Designed for rapid contest evaluation. Jump directly to specific narrative acts or control playback with your keyboard:
            </p>

            <div className="space-y-2 font-mono text-xs">
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-950 border border-slate-800">
                <span className="text-slate-300">Jump to Act I (The Cloud Myth)</span>
                <kbd className="px-2 py-1 rounded bg-slate-800 border border-slate-700 text-cyan-300 font-bold">1</kbd>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-950 border border-slate-800">
                <span className="text-slate-300">Jump to Act II (Garden Hose Anatomy)</span>
                <kbd className="px-2 py-1 rounded bg-slate-800 border border-slate-700 text-cyan-300 font-bold">2</kbd>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-950 border border-slate-800">
                <span className="text-slate-300">Jump to Act III (Chokepoints & Geopolitics)</span>
                <kbd className="px-2 py-1 rounded bg-slate-800 border border-slate-700 text-cyan-300 font-bold">3</kbd>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-950 border border-slate-800">
                <span className="text-slate-300">Jump to Act IV (When The Line Snaps)</span>
                <kbd className="px-2 py-1 rounded bg-slate-800 border border-slate-700 text-cyan-300 font-bold">4</kbd>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-950 border border-slate-800">
                <span className="text-slate-300">Jump to Act V (Packet Sandbox & Resiliency)</span>
                <kbd className="px-2 py-1 rounded bg-slate-800 border border-slate-700 text-cyan-300 font-bold">5</kbd>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-950 border border-slate-800">
                <span className="text-slate-300">Toggle Shortcuts Panel</span>
                <kbd className="px-2 py-1 rounded bg-slate-800 border border-slate-700 text-cyan-300 font-bold">?</kbd>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-slate-800 flex justify-end">
              <button 
                onClick={() => setIsOpen(false)}
                className="px-4 py-1.5 rounded-lg bg-cyan-500 text-slate-950 text-xs font-bold hover:bg-cyan-400 transition-colors"
              >
                Got It
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
'''

with open("src/components/hud/JudgeKeyboardHUD.jsx", "w", encoding="utf-8") as f:
    f.write(keyboard_hud)
print("  ✓ Created JudgeKeyboardHUD.jsx")


# 4. Integrate components into Act1_TheCloudMyth.jsx and Act2_GardenHose.jsx
act1_path = "src/components/acts/Act1_TheCloudMyth.jsx"
if os.path.exists(act1_path):
    with open(act1_path, "r", encoding="utf-8") as f:
        act1_content = f.read()
    
    if "SatelliteParadoxCalculator" not in act1_content:
        # Add import
        act1_content = act1_content.replace(
            "import HyperscalerChart from '../common/HyperscalerChart';",
            "import HyperscalerChart from '../common/HyperscalerChart';\\nimport SatelliteParadoxCalculator from '../common/SatelliteParadoxCalculator';"
        )
        # Add component before the closing div
        act1_content = act1_content.replace(
            "<HyperscalerChart />",
            "<HyperscalerChart />\\n\\n      {/* Myth Buster: Satellites vs Cables Physics Calculator */}\\n      <SatelliteParadoxCalculator />"
        )
        with open(act1_path, "w", encoding="utf-8") as f:
            f.write(act1_content)
        print("  ✓ Wired SatelliteParadoxCalculator into Act I")

act2_path = "src/components/acts/Act2_GardenHose.jsx"
if os.path.exists(act2_path):
    with open(act2_path, "r", encoding="utf-8") as f:
        act2_content = f.read()
    
    if "HistoricalMorseSlider" not in act2_content:
        # Add import
        act2_content = act2_content.replace(
            "import CableCrossSectionSVG from '../common/CableCrossSectionSVG';",
            "import CableCrossSectionSVG from '../common/CableCrossSectionSVG';\\nimport HistoricalMorseSlider from '../common/HistoricalMorseSlider';"
        )
        # Add component
        act2_content = act2_content.replace(
            "<CableCrossSectionSVG />",
            "<CableCrossSectionSVG />\\n\\n      {/* 165-Year Morse to Laser Historical Scrubber */}\\n      <HistoricalMorseSlider />"
        )
        with open(act2_path, "w", encoding="utf-8") as f:
            f.write(act2_content)
        print("  ✓ Wired HistoricalMorseSlider into Act II")


# 5. Integrate JudgeKeyboardHUD into App.jsx
app_path = "src/App.jsx"
if os.path.exists(app_path):
    with open(app_path, "r", encoding="utf-8") as f:
        app_content = f.read()
    
    if "JudgeKeyboardHUD" not in app_content:
        app_content = app_content.replace(
            "import AutoPilotController from './components/hud/AutoPilotController';",
            "import AutoPilotController from './components/hud/AutoPilotController';\\nimport JudgeKeyboardHUD from './components/hud/JudgeKeyboardHUD';"
        )
        app_content = app_content.replace(
            "<AutoPilotController />",
            "<AutoPilotController />\\n      <JudgeKeyboardHUD onJumpToAct={(act) => {\\n        const element = document.getElementById(`act-${act}`);\\n        if (element) element.scrollIntoView({ behavior: 'smooth' });\\n      }} />"
        )
        with open(app_path, "w", encoding="utf-8") as f:
            f.write(app_content)
        print("  ✓ Wired JudgeKeyboardHUD into App.jsx")

print("\\n🎉 All Competition Upgrades successfully injected!")
