import React from 'react';
import OceanDiveCanvas from './OceanDiveCanvas';
import Cable3DDissector from './Cable3DDissector';
import GlobeChokepoints from './GlobeChokepoints';

export default function MasterStage(props) {
  // Support either scrollState object prop or individual props
  const scrollState = props.scrollState || {
    activeAct: props.currentAct ?? props.activeAct ?? 0,
    currentAct: props.currentAct ?? props.activeAct ?? 0,
    currentDepth: props.currentDepth ?? 0,
    scrollProgress: props.scrollProgress ?? 0
  };

  const activeAct = scrollState.activeAct ?? scrollState.currentAct ?? 0;

  return (
    <div className="fixed inset-0 w-full h-full -z-10 pointer-events-none overflow-hidden bg-slate-950">
      {/* 1. Global Bathymetric Particle Descent (Active in Hero, Act 1, and throughout) */}
      <div className={`absolute inset-0 transition-opacity duration-1000 ${activeAct <= 2 ? 'opacity-100' : 'opacity-40'}`}>
        <OceanDiveCanvas scrollState={scrollState} />
      </div>

      {/* 2. 3D Concentric Cable Dissector (Active during Act 2) */}
      <div className={`absolute inset-0 transition-all duration-700 pointer-events-auto ${
        activeAct === 2 ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-95 pointer-events-none -z-10'
      }`}>
        <Cable3DDissector scrollState={scrollState} />
      </div>

      {/* 3. 3D Subsea Cable Globe & Chokepoints (Active during Act 3) */}
      <div className={`absolute inset-0 transition-all duration-700 pointer-events-auto ${
        activeAct === 3 ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-95 pointer-events-none -z-10'
      }`}>
        <GlobeChokepoints scrollState={scrollState} />
      </div>
    </div>
  );
}
