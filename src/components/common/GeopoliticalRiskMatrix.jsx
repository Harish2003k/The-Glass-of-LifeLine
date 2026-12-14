import React, { useState } from 'react';
import { Shield, AlertTriangle, Globe, Search, ExternalLink, Activity, ArrowUpRight } from 'lucide-react';

const COUNTRY_DATA = [
  { country: "Taiwan", landingStations: 4, cables: 15, primaryChokepoint: "Luzon Strait (92%)", risk: "CRITICAL", grade: "D-", spofNote: "2006 Hengchun quake severed 8 cables in 30 seconds; isolated from global banking." },
  { country: "Egypt (Suez)", landingStations: 7, cables: 18, primaryChokepoint: "Red Sea / Suez Isthmus (100%)", risk: "CRITICAL", grade: "F", spofNote: "17% of all global internet traffic passes through a single 100-mile trench in Egypt." },
  { country: "Tonga", landingStations: 1, cables: 1, primaryChokepoint: "Single Domestic Spur", risk: "EXTREME", grade: "F-", spofNote: "2022 Hunga Tonga volcano severed sole line; zero internet for 38 straight days." },
  { country: "Singapore", landingStations: 18, cables: 26, primaryChokepoint: "Strait of Malacca (68%)", risk: "HIGH", grade: "B-", spofNote: "Extreme maritime traffic density results in highest anchor-drag fault rates in Asia." },
  { country: "United Kingdom", landingStations: 42, cables: 54, primaryChokepoint: "English Channel (45%)", risk: "LOW", grade: "A", spofNote: "Extensive Atlantic and North Sea landing diversity across Bude, Highbridge, and Lowestoft." },
  { country: "United States (East)", landingStations: 22, cables: 31, primaryChokepoint: "Long Island / NJ Shore (58%)", risk: "LOW", grade: "A+", spofNote: "Heavily meshed transoceanic routing with diversified southern landing paths in Virginia Beach." },
  { country: "Japan", landingStations: 28, cables: 29, primaryChokepoint: "Tokyo Bay / Sendai Trench", risk: "MEDIUM", grade: "B+", spofNote: "Highly vulnerable to seismic tsunamis but protected by decentralized ring topology." },
  { country: "Australia", landingStations: 14, cables: 16, primaryChokepoint: "Sydney Heads (72%)", risk: "MEDIUM", grade: "B", spofNote: "Geographically isolated; reliant on Perth (Indo-European) and Sydney (Pacific) gateways." },
  { country: "Iceland", landingStations: 4, cables: 5, primaryChokepoint: "North Atlantic Ridge", risk: "LOW", grade: "A-", spofNote: "Geo-thermally powered data haven with 4 redundant multi-terabit subsea spurs to Europe." },
  { country: "Vietnam", landingStations: 3, cables: 5, primaryChokepoint: "South China Sea (85%)", risk: "HIGH", grade: "D", spofNote: "Experienced simultaneous cuts on 4 of its 5 international subsea cables in early 2023." }
];

export default function GeopoliticalRiskMatrix() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCountry, setSelectedCountry] = useState(COUNTRY_DATA[0]);

  const filtered = COUNTRY_DATA.filter(c => 
    c.country.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.primaryChokepoint.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="my-12 p-6 md:p-8 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-2xl backdrop-blur-xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-mono mb-2">
            <Shield className="w-3.5 h-3.5" />
            SOVEREIGN RESILIENCE BENCHMARK
          </div>
          <h3 className="text-2xl font-bold text-white tracking-tight">
            Geopolitical & Seismic Chokepoint Risk Matrix
          </h3>
          <p className="text-slate-400 text-sm mt-1 max-w-2xl">
            Evaluate how national economies and critical sovereign infrastructure are exposed to underwater bottlenecks, shallow-water anchoring, and submarine sabotage.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative min-w-[240px]">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text"
            placeholder="Search nation or chokepoint..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Table Column */}
        <div className="lg:col-span-7 overflow-x-auto max-h-[380px] overflow-y-auto pr-2 custom-scrollbar">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400">
                <th className="py-2.5 px-3">Sovereign Nation</th>
                <th className="py-2.5 px-3">Cables</th>
                <th className="py-2.5 px-3">Chokepoint Exposure</th>
                <th className="py-2.5 px-3">Risk Level</th>
                <th className="py-2.5 px-3 text-right">Grade</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr 
                  key={item.country}
                  onClick={() => setSelectedCountry(item)}
                  className={`cursor-pointer border-b border-slate-800/60 transition-colors ${
                    selectedCountry.country === item.country 
                      ? 'bg-cyan-500/10 text-cyan-300' 
                      : 'hover:bg-slate-800/50 text-slate-300'
                  }`}
                >
                  <td className="py-3 px-3 font-bold flex items-center gap-2">
                    <Globe className="w-3.5 h-3.5 opacity-60" />
                    {item.country}
                  </td>
                  <td className="py-3 px-3">{item.cables}</td>
                  <td className="py-3 px-3 text-slate-400">{item.primaryChokepoint}</td>
                  <td className="py-3 px-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      item.risk === 'CRITICAL' || item.risk === 'EXTREME'
                        ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                        : item.risk === 'HIGH'
                        ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                        : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    }`}>
                      {item.risk}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-right font-bold text-sm">
                    {item.grade}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Selected Country Dossier Card */}
        <div className="lg:col-span-5 p-5 rounded-xl bg-slate-950/80 border border-cyan-500/30 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start mb-3">
              <div>
                <span className="text-[10px] font-mono text-cyan-400 tracking-wider uppercase">Vulnerability Dossier</span>
                <h4 className="text-xl font-bold text-white">{selectedCountry.country}</h4>
              </div>
              <div className="text-right">
                <div className="text-[10px] font-mono text-slate-400">Resilience Rating</div>
                <div className={`text-2xl font-mono font-black ${
                  selectedCountry.grade.startsWith('A') ? 'text-emerald-400' :
                  selectedCountry.grade.startsWith('B') ? 'text-cyan-400' :
                  selectedCountry.grade.startsWith('C') ? 'text-amber-400' : 'text-rose-500'
                }`}>
                  {selectedCountry.grade}
                </div>
              </div>
            </div>

            <div className="space-y-2.5 my-4 font-mono text-xs">
              <div className="flex justify-between p-2 rounded bg-slate-900 border border-slate-800">
                <span className="text-slate-400">Landing Stations:</span>
                <span className="text-white font-bold">{selectedCountry.landingStations} Stations</span>
              </div>
              <div className="flex justify-between p-2 rounded bg-slate-900 border border-slate-800">
                <span className="text-slate-400">Active Subsea Cables:</span>
                <span className="text-white font-bold">{selectedCountry.cables} Independent Cables</span>
              </div>
              <div className="flex justify-between p-2 rounded bg-slate-900 border border-slate-800">
                <span className="text-slate-400">Critical Chokepoint:</span>
                <span className="text-amber-300 font-bold">{selectedCountry.primaryChokepoint}</span>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-xs text-rose-200">
              <div className="font-bold flex items-center gap-1.5 mb-1 text-rose-400">
                <AlertTriangle className="w-3.5 h-3.5" /> Single Point of Failure (SPOF):
              </div>
              <p className="leading-relaxed opacity-90">{selectedCountry.spofNote}</p>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800 text-[10px] font-mono text-slate-400 flex justify-between items-center">
            <span>Source: ICPC & TeleGeography Telemetry</span>
            <span className="text-cyan-400">Evaluated 2026</span>
          </div>
        </div>
      </div>
    </div>
  );
}
