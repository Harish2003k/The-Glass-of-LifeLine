import React, { useState } from 'react';
import { 
  Workflow, 
  Compass, 
  X, 
  Target, 
  Layers, 
  Globe2, 
  Activity, 
  AlertTriangle, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  Cpu, 
  Sparkles,
  Award,
  ChevronRight,
  Database
} from 'lucide-react';

const ACT_FLOW = [
  {
    step: '01',
    act: 'Act I',
    depth: '0m – 200m',
    title: 'The Cloud Myth & Hyperscaler Privatization',
    thesis: 'Disproving the satellite misconception.',
    whatJudgesSee: '250-unit bandwidth dot matrix (1 yellow satellite dot vs 249 cyan cable dots), Hyperscaler private ownership explosion from 1.8% to 74.6%, and judge regional timezone cable detection.',
    icon: Globe2,
    color: 'from-cyan-500 to-blue-500',
    borderColor: 'border-cyan-500/40',
    textColor: 'text-cyan-400'
  },
  {
    step: '02',
    act: 'Act II',
    depth: '200m – 1,000m',
    title: 'Anatomy of a Garden Hose',
    thesis: 'The physical paradox of ultra-thin glass under abyssal pressure.',
    whatJudgesSee: 'Interactive CAD cross-section showing 125µm fiber core compared against a 100µm human hair, surviving 80 MPa (790 atm) hydrostatic pressure, plus Queen Victoria 1858 vs 2026 Morse slider.',
    icon: Cpu,
    color: 'from-blue-500 to-indigo-500',
    borderColor: 'border-blue-500/40',
    textColor: 'text-blue-400'
  },
  {
    step: '03',
    act: 'Act III',
    depth: '1,000m – 4,000m',
    title: 'Geopolitical Single Points of Failure (SPOFs)',
    thesis: 'The physical bottlenecks that can sever continents.',
    whatJudgesSee: 'Holographic 3D Earth globe with live cable arcs, pulsating red chokepoint radar waves (Malacca, Red Sea, Luzon), and a 30+ nation risk grade scorecard.',
    icon: AlertTriangle,
    color: 'from-amber-500 to-rose-500',
    borderColor: 'border-amber-500/40',
    textColor: 'text-amber-400'
  },
  {
    step: '04',
    act: 'Act IV',
    depth: '4,000m – 6,000m',
    title: 'When The Line Snaps: Kinetic Outages & Monte Carlo',
    thesis: 'Simulating cascading failure and stochastic repair recovery.',
    whatJudgesSee: 'Live sever simulation with spark discharges, 5-stage ROV repair pipeline, and stochastic Monte Carlo cascade simulation (N = 1,000) computing 99% Value-at-Risk (VaR).',
    icon: Activity,
    color: 'from-rose-500 to-red-600',
    borderColor: 'border-rose-500/40',
    textColor: 'text-rose-400'
  },
  {
    step: '05',
    act: 'Act V',
    depth: '6,000m – 8,000m',
    title: 'The Master Analytics Suite & Econometric Rigor',
    thesis: 'Empirical proof and real-world network benchmarking.',
    whatJudgesSee: 'Live browser latency benchmark against fused-silica physical velocity (204,190 km/s), formal OLS linear regression (R² = 0.948, p < 0.0001), and declassified Executive Dossier.',
    icon: Database,
    color: 'from-emerald-500 to-teal-500',
    borderColor: 'border-emerald-500/40',
    textColor: 'text-emerald-400'
  }
];

export default function ProjectNarrativeFlow() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('journey'); // 'journey' | 'why' | 'rubric'

  return (
    <>
      {/* Floating Trigger Button at Bottom Left */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 left-6 z-40 group flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-slate-900/90 hover:bg-slate-800 border border-cyan-500/40 hover:border-cyan-400 text-white shadow-xl shadow-cyan-950/40 backdrop-blur-md transition-all duration-300 hover:scale-105 active:scale-95"
        title="Explore Project Narrative Architecture & Rationale"
        aria-label="Why We Built This - Project Flow"
      >
        <div className="relative flex items-center justify-center">
          <Workflow className="w-4 h-4 text-cyan-400 group-hover:rotate-45 transition-transform duration-300" />
          <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-cyan-400 animate-ping opacity-75" />
        </div>
        <span className="text-xs font-mono font-bold tracking-wide text-slate-200 group-hover:text-cyan-300">
          Why We Built This <span className="text-cyan-400">&bull; Flow</span>
        </span>
      </button>

      {/* Interactive Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div 
            className="relative w-full max-w-4xl max-h-[90vh] bg-slate-900/95 border border-cyan-500/30 rounded-3xl shadow-2xl flex flex-col overflow-hidden text-slate-100"
            role="dialog"
            aria-modal="true"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/70">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-lg font-bold text-white tracking-wide">
                      Project Narrative Architecture
                    </h2>
                    <span className="px-2 py-0.5 text-[10px] font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 rounded font-semibold">
                      COMPETITION ROADMAP
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">
                    A conceptual &amp; technical guide for Judges (IEEE VIS &bull; ASA &bull; NYT Standards)
                  </p>
                </div>
              </div>

              {/* Close Button */}
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-colors"
                aria-label="Close flow modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Navigation Tabs */}
            <div className="flex border-b border-slate-800 bg-slate-950/40 px-6 gap-2 pt-2">
              <button
                onClick={() => setActiveTab('journey')}
                className={`flex items-center gap-2 px-4 py-2.5 text-xs font-mono font-semibold border-b-2 transition-all ${
                  activeTab === 'journey'
                    ? 'border-cyan-400 text-cyan-300 bg-cyan-500/5'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <Workflow className="w-3.5 h-3.5" />
                1. The 5-Act Narrative Journey
              </button>
              <button
                onClick={() => setActiveTab('why')}
                className={`flex items-center gap-2 px-4 py-2.5 text-xs font-mono font-semibold border-b-2 transition-all ${
                  activeTab === 'why'
                    ? 'border-cyan-400 text-cyan-300 bg-cyan-500/5'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <Target className="w-3.5 h-3.5" />
                2. Why We Built This (The Thesis)
              </button>
              <button
                onClick={() => setActiveTab('rubric')}
                className={`flex items-center gap-2 px-4 py-2.5 text-xs font-mono font-semibold border-b-2 transition-all ${
                  activeTab === 'rubric'
                    ? 'border-cyan-400 text-cyan-300 bg-cyan-500/5'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <Award className="w-3.5 h-3.5" />
                3. Judge Rubric Alignment
              </button>
            </div>

            {/* Modal Body Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 text-sm">
              
              {/* TAB 1: 5-ACT NARRATIVE JOURNEY */}
              {activeTab === 'journey' && (
                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-cyan-500/5 border border-cyan-500/20 text-xs text-slate-300 flex items-start gap-3">
                    <Sparkles className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white block font-mono">BATHYMETRIC SCROLLYTELLING ARCHITECTURE</strong>
                      As judges scroll down the page, they physically descend from sea level (0m) to the Mariana Trench (8,000m). Every Act pairs an econometric thesis with an interactive mathematical model and reactive 3D WebGL visuals.
                    </div>
                  </div>

                  <div className="space-y-3">
                    {ACT_FLOW.map((item, index) => {
                      const IconComponent = item.icon;
                      return (
                        <div 
                          key={item.step}
                          className={`p-4 rounded-2xl bg-slate-950/60 border ${item.borderColor} hover:bg-slate-950/90 transition-all space-y-2`}
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
                            <div className="flex items-center gap-2">
                              <span className="font-mono font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                                {item.act}
                              </span>
                              <span className={`font-bold text-sm ${item.textColor}`}>
                                {item.title}
                              </span>
                            </div>
                            <span className="font-mono text-[11px] text-slate-400">
                              Depth: {item.depth}
                            </span>
                          </div>

                          <p className="text-xs text-slate-300">
                            <strong className="text-slate-200">Core Argument:</strong> {item.thesis}
                          </p>

                          <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800/80 text-[11px] text-slate-400 flex items-start gap-2">
                            <IconComponent className={`w-4 h-4 ${item.textColor} flex-shrink-0 mt-0.5`} />
                            <span><strong className="text-slate-300">What Judges Experience:</strong> {item.whatJudgesSee}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* TAB 2: WHY WE BUILT THIS */}
              {activeTab === 'why' && (
                <div className="space-y-5">
                  <div className="p-5 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-3">
                    <h3 className="text-base font-bold text-white flex items-center gap-2 font-mono">
                      <Target className="w-4 h-4 text-cyan-400" />
                      1. The Cultural Blindspot: &quot;The Cloud&quot; Does Not Exist
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      The modern world operates under a mass cultural illusion: that our digital lives, global bank transfers, and generative AI models float weightlessly in satellite constellations or an ethereal &quot;Cloud&quot;. 
                    </p>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      In reality, <strong>99.6% of all transoceanic internet traffic and over $10 Trillion of daily interbank transactions (SWIFT, Fedwire, CHIPS)</strong> travel through hair-thin strands of high-purity fused silica glass resting under thousands of meters of water.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-2">
                      <div className="font-bold text-amber-300 text-xs font-mono uppercase tracking-wider flex items-center gap-1.5">
                        <AlertTriangle className="w-4 h-4 text-amber-400" />
                        The Vulnerability Gap
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        A single errant commercial ship anchor dragging across the sea floor can sever an entire nation&apos;s digital lifeline. With fewer than 60 active cable repair ships worldwide, repairs take weeks, leaving global commerce exposed.
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-2">
                      <div className="font-bold text-emerald-300 text-xs font-mono uppercase tracking-wider flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4 text-emerald-400" />
                        The Purpose of this Project
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        To build the definitive, interactive, data-driven briefing that transforms an invisible physical engineering marvel into an unforgettable tactile experience for policymakers, engineers, and researchers.
                      </p>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-950/60 border border-cyan-500/30 text-xs text-slate-300 font-mono">
                    <div className="text-cyan-400 font-bold mb-1">AUTHOR &amp; RESEARCH LEAD:</div>
                    <div>Harish Kumar Gupta &bull; Student Data Scrollytelling Contest 2026</div>
                  </div>
                </div>
              )}

              {/* TAB 3: JUDGE RUBRIC ALIGNMENT */}
              {activeTab === 'rubric' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-2">
                      <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-bold">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                        DATA RIGOR &amp; MODELING
                      </div>
                      <p className="text-xs text-slate-300">
                        Includes real TeleGeography route coordinates, NOAA soundings, stochastic Monte Carlo cascade simulation (N=1,000), and formal OLS linear regression (R² = 0.948, p &lt; 0.0001).
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-2">
                      <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs font-bold">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        VISUAL CRAFT &amp; INTERACTIVITY
                      </div>
                      <p className="text-xs text-slate-300">
                        Procedural WebGL Three.js Earth globe with Great Circle cable curves, active speed-of-light laser packet animation, and depth-reactive bathymetric ambient sonics.
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-2">
                      <div className="flex items-center gap-2 text-purple-400 font-mono text-xs font-bold">
                        <CheckCircle2 className="w-4 h-4 text-purple-400" />
                        ACCESSIBILITY &amp; STANDARDS
                      </div>
                      <p className="text-xs text-slate-300">
                        Full WCAG 2.1 AA compliance: High-Contrast mode, Reduced-Motion mode, full keyboard hotkeys ([1]–[5]), and automated AutoPilot dive mode.
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-2">
                      <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold">
                        <CheckCircle2 className="w-4 h-4 text-amber-400" />
                        ACTIONABLE POLICY INSIGHTS
                      </div>
                      <p className="text-xs text-slate-300">
                        Declassified printable Executive Dossier, live edge latency testing, single points of failure risk matrix, and downloadable raw CSV telemetry.
                      </p>
                    </div>
                  </div>
                </div>
              )}

            </div>

            {/* Modal Footer */}
            <div className="px-6 py-3 border-t border-slate-800 bg-slate-950/80 flex items-center justify-between text-xs text-slate-400 font-mono">
              <span>The Glass Lifeline &bull; Harish Kumar Gupta</span>
              <button
                onClick={() => setIsOpen(false)}
                className="px-4 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-black font-bold transition-colors"
              >
                Return to Ocean Descent
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
