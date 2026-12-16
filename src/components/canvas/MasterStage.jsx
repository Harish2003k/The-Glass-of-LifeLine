import React from 'react';
import Master3DBackground from './Master3DBackground';

export default function MasterStage({ scrollProgress = 0, currentDepth = 0, activeAct = 1 }) {
  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {/* 3D WebGL Holographic Globe & Subsea Laser Flow */}
      <Master3DBackground 
        scrollProgress={scrollProgress} 
        currentDepth={currentDepth} 
        activeAct={activeAct} 
      />

      {/* Balanced optical overlay so text is crisp and the 3D Earth pops with vibrant energy */}
      <div 
        className="absolute inset-0 bg-slate-950/35 pointer-events-none transition-opacity duration-700" 
        style={{
          opacity: Math.min(0.65, 0.25 + (currentDepth / 8000) * 0.35)
        }}
      />
      
      {/* Radial edge vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_50%,_rgba(2,6,23,0.75)_100%)] pointer-events-none" />
    </div>
  );
}
