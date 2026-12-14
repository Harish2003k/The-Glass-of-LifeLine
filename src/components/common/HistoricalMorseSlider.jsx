import React, { useState } from 'react';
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
