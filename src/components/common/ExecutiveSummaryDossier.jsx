import React from "react";
import { Award, CheckCircle2, FileText, ArrowRight } from "lucide-react";

export default function ExecutiveSummaryDossier() {
  const scrollToAct = (actId) => {
    const target = document.querySelector(`[data-act="${actId}"]`);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="glass-panel rounded-3xl p-6 md:p-8 border border-laser-cyan/40 my-16 max-w-4xl mx-auto shadow-2xl space-y-6">
      <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-laser-cyan">
        <Award className="w-4 h-4 text-amber-400" /> Contest Evaluation Dossier
      </div>

      <h3 className="font-display text-2xl md:text-3xl font-bold text-white leading-snug">
        Executive Briefing: 5 Discoveries in Physical Internet Geography
      </h3>

      <div className="space-y-3.5 text-xs sm:text-sm text-slate-300 font-mono">
        <div className="p-3.5 rounded-2xl bg-abyss-950/90 border border-slate-800 flex items-start gap-3">
          <span className="w-5 h-5 rounded-full bg-laser-cyan/20 border border-laser-cyan text-laser-cyan flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
            1
          </span>
          <div>
            <strong className="text-white">The Subsea Monopoly:</strong> 99.6% of all transoceanic internet traffic travels through ~600 physical seabed cables; space satellites handle only 0.4%.
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-abyss-950/90 border border-slate-800 flex items-start gap-3">
          <span className="w-5 h-5 rounded-full bg-laser-cyan/20 border border-laser-cyan text-laser-cyan flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
            2
          </span>
          <div>
            <strong className="text-white">The Garden Hose Paradox:</strong> In deep water (3,800m+), high hydrostatic pressure protects cables from surface hazards, allowing them to shrink to just 17mm in diameter.
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-abyss-950/90 border border-slate-800 flex items-start gap-3">
          <span className="w-5 h-5 rounded-full bg-laser-cyan/20 border border-laser-cyan text-laser-cyan flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
            3
          </span>
          <div>
            <strong className="text-white">Geopolitical Chokepoints:</strong> 90% of traffic between Europe and Asia funnels through a single 26 km corridor in the Red Sea (Bab el-Mandeb), where anchor strikes repeatedly cause continental outages.
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-abyss-950/90 border border-slate-800 flex items-start gap-3">
          <span className="w-5 h-5 rounded-full bg-laser-cyan/20 border border-laser-cyan text-laser-cyan flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
            4
          </span>
          <div>
            <strong className="text-white">Big Tech Takeover:</strong> Hyperscalers (Google, Meta, Microsoft, AWS) increased their ownership of global subsea lit capacity from 2% in 2004 to over 74% in 2026.
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-abyss-950/90 border border-laser-cyan/20 flex items-start gap-3">
          <span className="w-5 h-5 rounded-full bg-laser-cyan text-abyss-950 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
            5
          </span>
          <div>
            <strong className="text-laser-cyan">Physics vs. Space:</strong> Laser light traveling through silica glass (204,190 km/s) delivers round-trip latencies 10x to 15x faster than geostationary orbit satellites (35,786 km).
          </div>
        </div>
      </div>
    </div>
  );
}
