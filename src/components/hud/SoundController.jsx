// Web Audio API ambient deep-sea sonar synth
import React, { useState, useRef, useEffect } from "react";
import { Volume2, VolumeX } from "lucide-react";

export default function SoundController({ depthMeters = 0 }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef(null);
  const filterNodeRef = useRef(null);
  const pingIntervalRef = useRef(null);

  const startOceanAudio = () => {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioContext();
    audioCtxRef.current = ctx;

    // 1. Create deep-sea ambient brown noise / low drone oscillator
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const masterGain = ctx.createGain();

    osc1.type = "sine";
    osc1.frequency.setValueAtTime(52, ctx.currentTime); // Deep sub-bass hum

    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(78, ctx.currentTime);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(140, ctx.currentTime);
    filterNodeRef.current = filter;

    masterGain.gain.setValueAtTime(0.08, ctx.currentTime);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(masterGain);
    masterGain.connect(ctx.destination);

    osc1.start();
    osc2.start();

    // 2. Periodic submarine sonar ping every 7 seconds
    const triggerSonarPing = () => {
      if (!audioCtxRef.current || audioCtxRef.current.state !== "running") return;
      const now = ctx.currentTime;
      const pingOsc = ctx.createOscillator();
      const pingGain = ctx.createGain();

      pingOsc.type = "sine";
      pingOsc.frequency.setValueAtTime(1320, now);
      pingOsc.frequency.exponentialRampToValueAtTime(1180, now + 1.4);

      pingGain.gain.setValueAtTime(0.001, now);
      pingGain.gain.linearRampToValueAtTime(0.035, now + 0.04);
      pingGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);

      pingOsc.connect(pingGain);
      pingGain.connect(ctx.destination);

      pingOsc.start(now);
      pingOsc.stop(now + 1.9);
    };

    triggerSonarPing();
    pingIntervalRef.current = setInterval(triggerSonarPing, 7500);
  };

  const stopOceanAudio = () => {
    if (pingIntervalRef.current) clearInterval(pingIntervalRef.current);
    if (audioCtxRef.current) {
      audioCtxRef.current.close();
      audioCtxRef.current = null;
    }
  };

  const toggleSound = () => {
    if (isPlaying) {
      stopOceanAudio();
      setIsPlaying(false);
    } else {
      startOceanAudio();
      setIsPlaying(true);
    }
  };

  // Modulate filter frequency darker as user dives deeper
  useEffect(() => {
    if (isPlaying && filterNodeRef.current && audioCtxRef.current) {
      const targetFreq = Math.max(60, 220 - (depthMeters / 8000) * 160);
      filterNodeRef.current.frequency.setTargetAtTime(
        targetFreq,
        audioCtxRef.current.currentTime,
        0.3
      );
    }
  }, [depthMeters, isPlaying]);

  useEffect(() => {
    return () => stopOceanAudio();
  }, []);

  return (
    <button
      onClick={toggleSound}
      title={isPlaying ? "Mute Deep-Sea Sonar Audio" : "Enable Deep-Sea Sonar Audio"}
      className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all border ${
        isPlaying
          ? "bg-laser-cyan/20 border-laser-cyan text-laser-cyan shadow-[0_0_15px_rgba(0,242,254,0.3)]"
          : "bg-abyss-900/80 border-slate-700/70 text-slate-400 hover:text-slate-200 hover:border-slate-500"
      }`}
    >
      {isPlaying ? (
        <>
          <Volume2 className="w-3.5 h-3.5 animate-pulse" />
          <span className="hidden sm:inline">Sonar: ON</span>
        </>
      ) : (
        <>
          <VolumeX className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Sonar: OFF</span>
        </>
      )}
    </button>
  );
}