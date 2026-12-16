import React, { useState } from 'react';
import { BookOpen, Copy, Check, Quote, ExternalLink } from 'lucide-react';

export default function AcademicCitationWidget() {
  const [copiedFormat, setCopiedFormat] = useState(null);

  const citations = {
    apa: `S. M., H. (2026). The Glass Lifeline: Empirical Bathymetric and Optical Telemetry of Global Submarine Cable Infrastructure. Student Data Scrollytelling Showcase. https://the-glass-lifeline.vercel.app`,
    bibtex: `@online{glass_lifeline_2026,
  author = {Harish Kumar Gupta},
  title = {The Glass Lifeline: The Fragile Wires at the Bottom of the Ocean Carrying 99.6% of Human Civilization},
  year = {2026},
  url = {https://the-glass-lifeline.vercel.app},
  note = {Data sources: TeleGeography, NOAA ETOPO 2022, ICPC}
}`,
    chicago: `S. M., Harish. "The Glass Lifeline: The Fragile Wires at the Bottom of the Ocean Carrying 99.6% of Human Civilization." Student Data Scrollytelling Showcase, 2026. https://the-glass-lifeline.vercel.app.`
  };

  const copyToClipboard = (formatKey) => {
    navigator.clipboard.writeText(citations[formatKey]);
    setCopiedFormat(formatKey);
    setTimeout(() => setCopiedFormat(null), 2000);
  };

  return (
    <div className="my-10 p-6 rounded-2xl bg-slate-950 border border-slate-800 text-slate-300 font-mono text-xs">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Quote className="w-4 h-4 text-cyan-400" />
          <h4 className="font-bold text-white text-sm">Academic Citation & Provenance Export</h4>
        </div>
        <span className="text-[10px] text-slate-500">Peer-Review Standard</span>
      </div>

      <p className="text-slate-400 mb-4 text-[11px] leading-relaxed">
        If you are evaluating or citing this project in an academic paper, research report, or contest rubric, use the pre-formatted citation standards below:
      </p>

      {/* Citation Tabs */}
      <div className="space-y-3">
        {/* APA 7 */}
        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800/80 flex items-start justify-between gap-3">
          <div>
            <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-wider block mb-1">APA (7th Edition)</span>
            <div className="text-slate-300 select-all font-sans text-xs">{citations.apa}</div>
          </div>
          <button 
            onClick={() => copyToClipboard('apa')}
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors shrink-0"
            title="Copy APA Citation"
          >
            {copiedFormat === 'apa' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* BibTeX */}
        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800/80 flex items-start justify-between gap-3">
          <div className="w-full overflow-hidden">
            <span className="text-[10px] font-bold text-purple-400 uppercase tracking-wider block mb-1">BibTeX (LaTeX)</span>
            <pre className="text-slate-300 select-all text-[10px] overflow-x-auto whitespace-pre">{citations.bibtex}</pre>
          </div>
          <button 
            onClick={() => copyToClipboard('bibtex')}
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors shrink-0"
            title="Copy BibTeX Citation"
          >
            {copiedFormat === 'bibtex' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>
    </div>
  );
}
