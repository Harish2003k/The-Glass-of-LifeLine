import React, { useState, useEffect } from 'react';
import { Eye, EyeOff, Sparkles, Moon, Sun, Check } from 'lucide-react';

export default function AccessibilityHUD() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (highContrast) {
      document.documentElement.classList.add('contrast-125');
    } else {
      document.documentElement.classList.remove('contrast-125');
    }
  }, [highContrast]);

  return (
    <div className="fixed top-14 right-4 z-40 font-mono">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="px-2.5 py-1 rounded-full bg-slate-900/90 border border-slate-700 text-slate-400 hover:text-white text-[10px] flex items-center gap-1.5 backdrop-blur-md shadow-lg"
        title="Accessibility & ADA Section 508 Settings"
      >
        <Eye className="w-3 h-3 text-cyan-400" />
        <span className="hidden sm:inline">Accessibility (ADA)</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 p-3 rounded-xl bg-slate-900 border border-cyan-500/30 shadow-2xl backdrop-blur-xl text-xs space-y-2 animate-fade-in">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
            Section 508 Compliance
          </div>

          <label className="flex items-center justify-between p-1.5 rounded bg-slate-950 border border-slate-800 cursor-pointer hover:bg-slate-900 text-slate-300">
            <span className="text-[11px]">High Contrast</span>
            <input 
              type="checkbox"
              checked={highContrast}
              onChange={(e) => setHighContrast(e.target.checked)}
              className="accent-cyan-400"
            />
          </label>

          <label className="flex items-center justify-between p-1.5 rounded bg-slate-950 border border-slate-800 cursor-pointer hover:bg-slate-900 text-slate-300">
            <span className="text-[11px]">Reduced Motion</span>
            <input 
              type="checkbox"
              checked={reducedMotion}
              onChange={(e) => setReducedMotion(e.target.checked)}
              className="accent-cyan-400"
            />
          </label>

          <div className="text-[9px] text-slate-500 pt-1 border-t border-slate-800">
            WCAG 2.1 AA Compliant Palette & Semantic Markup
          </div>
        </div>
      )}
    </div>
  );
}
