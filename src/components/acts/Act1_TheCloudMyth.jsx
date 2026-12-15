import AIClusterBandwidthShockwave from '../common/AIClusterBandwidthShockwave';
import RegionalDependencyDetector from '../common/RegionalDependencyDetector';
import React from 'react';
import BandwidthDotMatrix from '../common/BandwidthDotMatrix';
import HyperscalerChart from '../common/HyperscalerChart';
import SatelliteParadoxCalculator from '../common/SatelliteParadoxCalculator';
import MetricBadge from '../common/MetricBadge';
import { Cloud, WifiOff, Globe2, ShieldCheck, DollarSign } from 'lucide-react';

export default function Act1_TheCloudMyth() {
  return (
    <section className="relative w-full max-w-6xl mx-auto px-4 md:px-8 py-24 z-10 font-sans">
      
      {/* Chapter Marker */}
      <div className="flex items-center gap-3 mb-4">
        <span className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-mono text-xs uppercase tracking-widest">
          Act I: Demystification
        </span>
        <div className="h-[1px] flex-1 bg-gradient-to-r from-cyan-500/30 to-transparent"></div>
      </div>

      <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-6">
        The Delusion of the Weightless "Cloud"
      </h2>

      <p className="text-slate-300 text-base md:text-lg leading-relaxed max-w-3xl mb-12">
        Every tap, stream, zoom call, and financial trade feels wireless and ethereal. We are told our lives exist in "The Cloud." But the cloud is not in the sky. It is laid along the jagged basalt of the ocean floor, soaked in saltwater under crushing hydrostatic pressures.
      </p>

      {/* 250 Dot Unit Visualization Matrix */}
      <BandwidthDotMatrix />

      {/* Real-time Telemetry Callouts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-16">
        <MetricBadge 
          icon={<Globe2 className="w-5 h-5 text-cyan-400" />}
          label="Transoceanic Traffic"
          value="99.6%"
          detail="Only 0.4% travels through orbital satellites, limited by atmospheric attenuation and RF spectrum limits."
        />
        <MetricBadge 
          icon={<DollarSign className="w-5 h-5 text-emerald-400" />}
          label="Daily Financial Volume"
          value="$10 Trillion+"
          detail="Global interbank settlements via SWIFT, Fedwire, and FOREX depend entirely on subsea physical fiber pairs."
        />
        <MetricBadge 
          icon={<WifiOff className="w-5 h-5 text-rose-400" />}
          label="Vulnerability Status"
          value="Physical & Fragile"
          detail="Average outer diameter is just 17mm to 21mm in deep ocean — roughly the thickness of an ordinary garden hose."
        />
      </div>

      {/* Hyperscaler Privatization Chart */}
      <HyperscalerChart />

      {/* 2026 Frontier AI Bandwidth Shockwave Simulator */}
      <AIClusterBandwidthShockwave />

      {/* The Satellite Delusion Interactive Simulator */}
      <RegionalDependencyDetector />

      {/* The Satellite Delusion Interactive Simulator */}
      <SatelliteParadoxCalculator />

    </section>
  );
}
