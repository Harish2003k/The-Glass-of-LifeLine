import React, { useState } from "react";
import { useScrollyEngine } from "./hooks/useScrollyEngine";
import TelemetryNavbar from "./components/hud/TelemetryNavbar";
import DepthRuler from "./components/hud/DepthRuler";
import AutoPilotController from "./components/hud/AutoPilotController";
import MasterStage from "./components/canvas/MasterStage";
import HeroSection from "./components/acts/HeroSection";
import Act1_TheCloudMyth from "./components/acts/Act1_TheCloudMyth";
import Act2_GardenHose from "./components/acts/Act2_GardenHose";
import Act3_Chokepoints from "./components/acts/Act3_Chokepoints";
import Act4_SeveredLine from "./components/acts/Act4_SeveredLine";
import Act5_PacketSandbox from "./components/acts/Act5_PacketSandbox";

export default function App() {
  const scrollState = useScrollyEngine();
  const [selectedSandboxRoute, setSelectedSandboxRoute] = useState(null);

  return (
    <div className="relative min-h-screen bg-abyss-950 text-slate-100 selection:bg-laser-cyan selection:text-abyss-950">
      {/* 1. Persistent Top Submarine Telemetry Bar */}
      <TelemetryNavbar scrollState={scrollState} />

      {/* 2. Right-Hand Bathymetric Ocean Depth Gauge */}
      <DepthRuler telemetry={scrollState.telemetry} activeAct={scrollState.activeAct} />

      {/* 3. Judge's Floating Auto-Dive Presentation Mode */}
      <AutoPilotController />

      {/* 4. Sticky Full-Screen 3D & Canvas Visual Stage */}
      <MasterStage
        scrollState={scrollState}
        selectedSandboxRoute={selectedSandboxRoute}
      />

      {/* 5. Scroll-Driven Narrative Acts */}
      <main className="relative z-10">
        <HeroSection />
        <Act1_TheCloudMyth />
        <Act2_GardenHose />
        <Act3_Chokepoints />
        <Act4_SeveredLine />
        <Act5_PacketSandbox onRouteChange={setSelectedSandboxRoute} />
      </main>
    </div>
  );
}