// Scroll progress, ocean depth & active act state hook
import { useState, useEffect, useCallback } from "react";
import { calculateOceanTelemetry } from "../utils/fiberOpticMath";

export function useScrollyEngine() {
  const [scrollState, setScrollState] = useState({
    globalProgress: 0, // 0.0 to 1.0 across entire page
    activeAct: 0,      // 0 = Hero, 1 = Ocean Dive, 2 = 3D Cable, 3 = Chokepoints, 4 = Outages, 5 = Sandbox
    actProgress: 0,    // 0.0 to 1.0 within current act
    activeStepIndex: 0,
    telemetry: calculateOceanTelemetry(0)
  });

  const handleScroll = useCallback(() => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const globalProgress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

    // Detect which [data-act] section is currently centered in the viewport
    const actElements = document.querySelectorAll("[data-act]");
    let detectedAct = 0;
    let detectedActProgress = 0;

    const viewportCenter = window.innerHeight * 0.5;

    actElements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= viewportCenter && rect.bottom >= viewportCenter) {
        detectedAct = parseInt(el.getAttribute("data-act"), 10) || 0;
        const totalActScroll = Math.max(1, rect.height);
        detectedActProgress = Math.min(
          1,
          Math.max(0, (viewportCenter - rect.top) / totalActScroll)
        );
      }
    });

    // Detect active step card inside the active act
    const stepElements = document.querySelectorAll(`[data-act="${detectedAct}"] [data-step]`);
    let detectedStep = 0;
    stepElements.forEach((stepEl) => {
      const rect = stepEl.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.65 && rect.bottom >= window.innerHeight * 0.25) {
        detectedStep = parseInt(stepEl.getAttribute("data-step"), 10) || 0;
      }
    });

    // Map scroll position to realistic ocean depth (in meters)
    let depthMeters = 0;
    if (detectedAct === 0) {
      depthMeters = Math.round(detectedActProgress * 50);
    } else if (detectedAct === 1) {
      // Act 1 dives from surface (0m) all the way to the Japan Trench (8,000m)
      depthMeters = Math.round(detectedActProgress * 8000);
    } else if (detectedAct === 2) {
      // Act 2 examines the cable on the abyssal plain (3,800m - 4,200m)
      depthMeters = Math.round(3800 + detectedActProgress * 400);
    } else if (detectedAct === 3) {
      // Act 3 tours global chokepoints
      depthMeters = Math.round(1200 + Math.sin(detectedActProgress * Math.PI) * 1800);
    } else if (detectedAct === 4) {
      depthMeters = 2400;
    } else {
      depthMeters = 4100;
    }

    setScrollState({
      globalProgress,
      activeAct: detectedAct,
      actProgress: detectedActProgress,
      activeStepIndex: detectedStep,
      telemetry: calculateOceanTelemetry(depthMeters)
    });
  }, []);

  useEffect(() => {
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [handleScroll]);

  return scrollState;
}