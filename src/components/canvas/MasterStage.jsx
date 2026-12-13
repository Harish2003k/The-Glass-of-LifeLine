// Sticky background visual controller
import React from "react";
import OceanDiveCanvas from "./OceanDiveCanvas";
import Cable3DDissector from "./Cable3DDissector";
import GlobeChokepoints from "./GlobeChokepoints";

export default function MasterStage({ scrollState, selectedSandboxRoute }) {
  const { activeAct, actProgress, activeStepIndex, telemetry } = scrollState;

  return (
    <div className="fixed inset-0 w-full h-screen z-0 overflow-hidden pointer-events-none bg-abyss-950">
      {/* Stage 1: Ocean Dive (Hero & Act 1) */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          activeAct <= 1 ? "opacity-100" : "opacity-0"
        }`}
      >
        <OceanDiveCanvas
          actProgress={actProgress}
          activeStepIndex={activeStepIndex}
          telemetry={telemetry}
        />
      </div>

      {/* Stage 2: 3D Cable Cutaway Dissector (Act 2) */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          activeAct === 2 ? "opacity-100" : "opacity-0"
        }`}
      >
        <Cable3DDissector activeStepIndex={activeStepIndex} />
      </div>

      {/* Stage 3: 3D Submarine Cable Globe (Acts 3, 4 & 5) */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          activeAct >= 3 ? "opacity-100" : "opacity-0"
        }`}
      >
        <GlobeChokepoints
          activeAct={activeAct}
          activeStepIndex={activeStepIndex}
          selectedRoute={selectedSandboxRoute}
        />
      </div>

      {/* Subtle Vignette Overlay for Maximum Text Readability */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(2,6,17,0.75)_100%)]" />
    </div>
  );
}