// Act 1: Deep sea descent & marine snow canvas
import React, { useRef, useEffect } from "react";
import { OCEAN_ZONES } from "../../data/oceanZonesData";

export default function OceanDiveCanvas({ actProgress = 0, activeStepIndex = 0, telemetry }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Generate 140 marine snow / bioluminescent particles
    const particles = Array.from({ length: 140 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      radius: Math.random() * 2.2 + 0.5,
      speedY: Math.random() * 0.7 + 0.2,
      alpha: Math.random() * 0.65 + 0.15,
      isBioluminescent: Math.random() > 0.78
    }));

    let tick = 0;

    const render = () => {
      tick += 0.015;
      const { width, height } = canvas;
      const depthRatio = Math.min(1, Math.max(0, telemetry.depthMeters / 8000));

      // 1. Dynamic Bathymetric Gradient Background
      const grad = ctx.createLinearGradient(0, 0, 0, height);
      if (depthRatio < 0.05) {
        // Near surface / orbital view
        grad.addColorStop(0, "#020617");
        grad.addColorStop(0.45, "#0c4a6e");
        grad.addColorStop(1, "#0369a1");
      } else if (depthRatio < 0.25) {
        // Sunlight to Twilight zone
        grad.addColorStop(0, "#0369a1");
        grad.addColorStop(1, "#071936");
      } else if (depthRatio < 0.6) {
        // Midnight Zone
        grad.addColorStop(0, "#06152d");
        grad.addColorStop(1, "#020611");
      } else {
        // Abyssal & Hadal Trench (Pitch Black)
        grad.addColorStop(0, "#020611");
        grad.addColorStop(1, "#010308");
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // 2. Sunlight God-Rays (fade out past 600m)
      const sunAlpha = Math.max(0, 1 - depthRatio * 6);
      if (sunAlpha > 0.01) {
        ctx.save();
        for (let i = 0; i < 5; i++) {
          const rayX = width * (0.15 + i * 0.18) + Math.sin(tick + i) * 30;
          const rayGrad = ctx.createLinearGradient(rayX, 0, rayX + 120, height * 0.85);
          rayGrad.addColorStop(0, `rgba(56, 189, 248, ${0.14 * sunAlpha})`);
          rayGrad.addColorStop(1, "rgba(56, 189, 248, 0)");
          ctx.fillStyle = rayGrad;
          ctx.beginPath();
          ctx.moveTo(rayX - 60, 0);
          ctx.lineTo(rayX + 60, 0);
          ctx.lineTo(rayX + 240, height);
          ctx.lineTo(rayX - 180, height);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }

      // 3. Marine Snow & Bioluminescent Specks (drift upward as camera dives down)
      particles.forEach((p) => {
        p.y -= p.speedY + depthRatio * 1.8;
        if (p.y < 0) {
          p.y = height;
          p.x = Math.random() * width;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        if (p.isBioluminescent && depthRatio > 0.2) {
          ctx.fillStyle = `rgba(0, 242, 254, ${p.alpha})`;
          ctx.shadowBlur = 10;
          ctx.shadowColor = "#00f2fe";
        } else {
          ctx.fillStyle = `rgba(203, 213, 225, ${p.alpha * 0.5})`;
          ctx.shadowBlur = 0;
        }
        ctx.fill();
      });
      ctx.shadowBlur = 0;

      // 4. Seabed & Glowing Glass Cable at Bottom of Dive (> 3,500m)
      if (depthRatio > 0.42) {
        const floorVisibility = Math.min(1, (depthRatio - 0.42) / 0.3);
        const floorY = height - 110 * floorVisibility;

        // Draw abyssal sediment ridge
        ctx.fillStyle = "#040b1a";
        ctx.beginPath();
        ctx.moveTo(0, height);
        for (let x = 0; x <= width; x += 60) {
          const ridgeOffset = Math.sin(x * 0.008 + 1.2) * 18;
          ctx.lineTo(x, floorY + ridgeOffset);
        }
        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fill();

        // Draw the 17mm Glowing Submarine Cable resting on the seabed
        ctx.save();
        ctx.strokeStyle = "#00f2fe";
        ctx.lineWidth = 4;
        ctx.shadowBlur = 25;
        ctx.shadowColor = "#00f2fe";
        ctx.beginPath();
        for (let x = 0; x <= width; x += 30) {
          const cableY = floorY + Math.sin(x * 0.008 + 1.2) * 18 - 4;
          if (x === 0) ctx.moveTo(x, cableY);
          else ctx.lineTo(x, cableY);
        }
        ctx.stroke();

        // Draw high-speed light pulse racing inside the cable
        const pulseX = ((tick * 380) % (width + 200)) - 100;
        const pulseY = floorY + Math.sin(pulseX * 0.008 + 1.2) * 18 - 4;
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(pulseX, pulseY, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, [telemetry.depthMeters]);

  const currentZone = OCEAN_ZONES[Math.min(OCEAN_ZONES.length - 1, activeStepIndex)] || OCEAN_ZONES[0];

  return (
    <div className="relative w-full h-full">
      <canvas ref={canvasRef} className="w-full h-full block" />

      {/* Bottom-Left Zone Classification Overlay */}
      <div className="absolute bottom-6 left-6 z-20 hidden md:block pointer-events-none">
        <div className="glass-panel px-4 py-3 rounded-xl border border-slate-800/80 max-w-xs">
          <div className="text-[10px] font-mono uppercase tracking-widest text-laser-cyan">
            Active Bathymetric Zone
          </div>
          <div className="font-display font-bold text-white text-sm mt-0.5">
            {currentZone.name}
          </div>
          <div className="text-xs font-mono text-slate-400 mt-1 flex items-center justify-between">
            <span>Light: {currentZone.lightPenetration}</span>
            <span className="text-laser-cyan">{currentZone.displayDepth}</span>
          </div>
        </div>
      </div>
    </div>
  );
}