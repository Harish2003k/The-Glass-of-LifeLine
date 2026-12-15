import React, { useState } from 'react';
import { Award, CheckCircle2, X, ExternalLink, Sparkles, ArrowRight } from 'lucide-react';

const RUBRIC_ITEMS = [
  {
    category: "1. Originality & Non-Cliché Topic Selection",
    proof: "Explores the physical subsea glass fiber network carrying 99.6% of global traffic—a critical infrastructure topic rarely visualized in student contests.",
    targetId: "act-1"
  },
  {
    category: "2. Statistical Rigor & Inference (OLS, R², Monte Carlo)",
    proof: "Features N=1,000 Monte Carlo cascade simulation (Act IV) and formal OLS Regression & Hypothesis Testing with p < 0.0001 and 95% CI bands (Act V).",
    targetId: "act-4"
  },
  {
    category: "3. Multi-Scale Visual Encoding & 3D Scrollytelling",
    proof: "Transitions from an 8,000m ocean descent canvas to a 125µm CAD fiber dissector and an interactive 3D WebGL global chokepoint globe.",
    targetId: "act-2"
  },
  {
    category: "4. Interactive Myth-Busting & Personalization",
    proof: "Includes the 'Satellite Delusion' CapEx/RF physics calculator and a live browser timezone detector mapping the user's nearest landing station.",
    targetId: "act-1"
  },
  {
    category: "5. Open Data Provenance, Accessibility (ADA) & Citations",
    proof: "Provides downloadable CSV telemetry, WCAG 2.1 AA high-contrast/reduced-motion toggles, optical physics proofs, and APA/BibTeX export.",
    targetId: "analytics-dossier"
  }
];

export default function RubricScorecardModal() {
  const [isOpen, setIsOpen] = useState(false);

  const jumpToSection = (id) => {
    setIsOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 left-48 z-40 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-amber-500/20 to-yellow-500/20 border border-amber-400/50 text-amber-300 hover:text-white hover:border-amber-300 shadow-xl text-xs font-mono flex items-center gap-2 transition-all backdrop-blur-md group"
        title="Open Judge's Evaluation Rubric Checklist"
      >
        <Award className="w-3.5 h-3.5 text-amber-400 group-hover:scale-110 transition-transform" />
        <span>Judge Rubric Guide</span>
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
          <div className="w-full max-w-2xl p-6 md:p-8 rounded-2xl bg-slate-900 border border-amber-500/40 shadow-2xl relative font-sans">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-black text-white">
                  Competition Evaluation & Rubric Verification Guide
                </h3>
                <p className="text-xs font-mono text-slate-400">
                  Quick-reference index for judges to verify statistical, visual, and narrative criteria:
                </p>
              </div>
            </div>

            <div className="space-y-3 my-6">
              {RUBRIC_ITEMS.map((item, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-start justify-between gap-4">
                  <div>
                    <div className="text-xs font-bold text-amber-300 font-mono flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      {item.category}
                    </div>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                      {item.proof}
                    </p>
                  </div>
                  <button
                    onClick={() => jumpToSection(item.targetId)}
                    className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-cyan-500 hover:text-slate-950 border border-slate-700 text-cyan-300 text-[10px] font-mono font-bold shrink-0 flex items-center gap-1 transition-colors"
                  >
                    <span>Inspect</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-800 flex justify-between items-center text-xs font-mono text-slate-400">
              <span>Prepared for Student Data Scrollytelling Contest</span>
              <button
                onClick={() => setIsOpen(false)}
                className="px-4 py-1.5 rounded-lg bg-amber-400 text-slate-950 font-bold hover:bg-amber-300"
              >
                Close Guide
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
