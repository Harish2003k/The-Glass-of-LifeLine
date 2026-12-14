import React, { useRef, useEffect } from 'react';
import { getZoneForDepth } from '../../data/oceanZonesData';

export default function OceanDiveCanvas({ scrollState = {} }) {
  const canvasRef = useRef(null);
  const depth = Math.max(0, Number(scrollState.currentDepth) || 0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Marine snow particles
    const particleCount = 120;
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.8 + 0.4,
      speedY: Math.random() * 0.4 + 0.1,
      speedX: (Math.random() - 0.5) * 0.2,
      opacity: Math.random() * 0.6 + 0.2
    }));

    const render = () => {
      // Calculate depth color transition:
      // 0m: Deep Cyan/Teal (#022c43 -> #051329)
      // 8000m: Pitch Abyss (#010409 -> #000000)
      const depthFactor = Math.min(1, Math.max(0, depth / 8000));
      
      const r1 = Math.round(2 * (1 - depthFactor));
      const g1 = Math.round(44 * (1 - depthFactor));
      const b1 = Math.round(67 * (1 - depthFactor) + 9 * depthFactor);

      const gradient = ctx.createLinearGradient(0, 0, 0, height);
      gradient.addColorStop(0, `rgb(${r1}, ${g1}, ${b1})`);
      gradient.addColorStop(1, '#020617');

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Draw marine snow particles
      particles.forEach((p) => {
        p.y += p.speedY + depthFactor * 0.2;
        p.x += p.speedX;

        if (p.y > height) {
          p.y = 0;
          p.x = Math.random() * width;
        }
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(180, 230, 255, ${p.opacity * (1 - depthFactor * 0.4)})`;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [depth]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full block pointer-events-none"
    />
  );
}
