import React, { useEffect, useState } from "react";
import { Play, Pause, RotateCcw } from "lucide-react";

export default function AutoPilotController() {
  const [isAutoScrolling, setIsAutoScrolling] = useState(false);

  useEffect(() => {
    if (!isAutoScrolling) return undefined;

    let frameId;
    let previousTime = 0;
    const scroller = document.scrollingElement || document.documentElement;

    const stopOnUserInput = () => setIsAutoScrolling(false);

    const scrollFrame = (time) => {
      if (!previousTime) previousTime = time;
      const elapsed = Math.min(time - previousTime, 40);
      previousTime = time;

      const maxScroll = scroller.scrollHeight - window.innerHeight;

      if (maxScroll <= 0 || scroller.scrollTop >= maxScroll - 1) {
        setIsAutoScrolling(false);
        return;
      }

      scroller.scrollTop = Math.min(maxScroll, scroller.scrollTop + elapsed * 0.11);
      frameId = requestAnimationFrame(scrollFrame);
    };

    frameId = requestAnimationFrame(scrollFrame);

    const stopOnScrollKey = (event) => {
      if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(event.key)) {
        stopOnUserInput();
      }
    };

    window.addEventListener("wheel", stopOnUserInput, { passive: true });
    window.addEventListener("touchstart", stopOnUserInput, { passive: true });
    window.addEventListener("keydown", stopOnScrollKey);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("wheel", stopOnUserInput);
      window.removeEventListener("touchstart", stopOnUserInput);
      window.removeEventListener("keydown", stopOnScrollKey);
    };
  }, [isAutoScrolling]);

  const returnToSurface = () => {
    setIsAutoScrolling(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2">
      <button
        type="button"
        onClick={() => setIsAutoScrolling((current) => !current)}
        aria-pressed={isAutoScrolling}
        className={`flex items-center gap-2 rounded-full border px-4 py-2.5 font-mono text-xs uppercase tracking-wider shadow-2xl transition ${
          isAutoScrolling
            ? "border-amber-300 bg-amber-400 font-bold text-abyss-950"
            : "glass-panel border-laser-cyan/40 text-laser-cyan hover:bg-laser-cyan/20"
        }`}
      >
        {isAutoScrolling ? (
          <>
            <Pause className="h-3.5 w-3.5" />
            <span>Pause Auto-Dive</span>
          </>
        ) : (
          <>
            <Play className="h-3.5 w-3.5" />
            <span>Auto-Dive Tour</span>
          </>
        )}
      </button>

      <button
        type="button"
        onClick={returnToSurface}
        aria-label="Return to top"
        title="Return to the surface"
        className="glass-panel rounded-full border border-slate-700 p-2.5 text-slate-300 transition hover:border-laser-cyan hover:text-white"
      >
        <RotateCcw className="h-4 w-4" />
      </button>
    </div>
  );
}
