import React, { useState, useEffect } from "react";
import { Play, Pause, RotateCcw } from "lucide-react";

export default function AutoPilotController() {
  const [isAutoScrolling, setIsAutoScrolling] = useState(false);

  useEffect(() => {
    if (!isAutoScrolling) return;

    let animFrame;
    const step = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (window.scrollY >= maxScroll - 2) {
        setIsAutoScrolling(false);
        return;
      }
      window.scrollBy(0, 1.8); // Smooth cinematic dive speed
      animFrame = requestAnimationFrame(step);
    };

    animFrame = requestAnimationFrame(step);

    // Pause auto-scroll if user manually scrolls with mouse wheel or touch
    const stopOnManual = () => setIsAutoScrolling(false);
    window.addEventListener("wheel", stopOnManual, { passive: true });
    window.addEventListener("touchstart", stopOnManual, { passive: true });

    return () => {
      cancelAnimationFrame(animFrame);
      window.removeEventListener("wheel", stopOnManual);
      window.removeEventListener("touchstart", stopOnManual);
    };
  }, [isAutoScrolling]);

  const scrollToTop = () => {
    setIsAutoScrolling(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2">
      <button
        onClick={() => setIsAutoScrolling(!isAutoScrolling)}
        className={`flex items-center gap-2 px-4 py-2.5 rounded-full font-mono text-xs uppercase tracking-wider transition-all border shadow-2xl ${
          isAutoScrolling
            ? "bg-amber-400 text-abyss-950 border-amber-300 font-bold shadow-[0_0_20px_rgba(255,154,0,0.5)]"
            : "glass-panel text-laser-cyan border-laser-cyan/40 hover:bg-laser-cyan/20"
        }`}
        title="Automatically glide through the entire ocean scrollytelling narrative"
      >
        {isAutoScrolling ? (
          <>
            <Pause className="w-3.5 h-3.5 fill-current" />
            <span>Pause Auto-Dive</span>
          </>
        ) : (
          <>
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Auto-Dive Tour</span>
          </>
        )}
      </button>

      <button
        onClick={scrollToTop}
        className="p-2.5 rounded-full glass-panel border border-slate-700 text-slate-300 hover:text-white hover:border-laser-cyan transition"
        title="Return to Ocean Surface (Top)"
      >
        <RotateCcw className="w-4 h-4" />
      </button>
    </div>
  );
}