import ProjectNarrativeFlow from './components/hud/ProjectNarrativeFlow';
import RubricScorecardModal from './components/hud/RubricScorecardModal';
import AccessibilityHUD from './components/hud/AccessibilityHUD';
import React from 'react';
import MasterStage from './components/canvas/MasterStage';
import TelemetryNavbar from './components/hud/TelemetryNavbar';
import DepthRuler from './components/hud/DepthRuler';
import AutoPilotController from './components/hud/AutoPilotController';
import JudgeKeyboardHUD from './components/hud/JudgeKeyboardHUD';
import AcademicMethodologyModal from './components/common/AcademicMethodologyModal';

import HeroSection from './components/acts/HeroSection';
import Act1_TheCloudMyth from './components/acts/Act1_TheCloudMyth';
import Act2_GardenHose from './components/acts/Act2_GardenHose';
import Act3_Chokepoints from './components/acts/Act3_Chokepoints';
import Act4_SeveredLine from './components/acts/Act4_SeveredLine';
import Act5_PacketSandbox from './components/acts/Act5_PacketSandbox';

import { useScrollyEngine } from './hooks/useScrollyEngine';

export default function App() {
  const { currentAct, activeAct, currentDepth, scrollProgress, scrollState } = useScrollyEngine();

  const handleJumpToAct = (actNumber) => {
    const el = document.getElementById(`act-${actNumber}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 selection:bg-cyan-500 selection:text-slate-950">
      {/* 1. Fixed Telemetry HUD Navigation */}
      <TelemetryNavbar currentAct={activeAct} currentDepth={currentDepth} />

      {/* 2. Fixed Left-side Bathymetric Depth Ruler */}
      <DepthRuler currentDepth={currentDepth} />

      {/* 3. Floating Auto-Dive Presentation Controller */}
      <AutoPilotController />
      <AccessibilityHUD />

      {/* 4. Keyboard Shortcuts HUD */}
      <JudgeKeyboardHUD onJumpToAct={handleJumpToAct} />

      {/* 5. Academic Physics & Methodology Dossier */}
      <AcademicMethodologyModal />
      <RubricScorecardModal />

      {/* 6. Master 3D / Canvas Stage */}
      <MasterStage scrollState={scrollState} />

      {/* 7. Narrative Scrollytelling Story Deck */}
      <main className="relative z-10 flex flex-col pointer-events-auto">
        <HeroSection />

        <div id="act-1">
          <Act1_TheCloudMyth />
        </div>

        <div id="act-2">
          <Act2_GardenHose />
        </div>

        <div id="act-3">
          <Act3_Chokepoints />
        </div>

        <div id="act-4">
          <Act4_SeveredLine />
        </div>

        <div id="act-5">
          <Act5_PacketSandbox />
        </div>
      </main>
    
      <ProjectNarrativeFlow />
</div>
  );
}
