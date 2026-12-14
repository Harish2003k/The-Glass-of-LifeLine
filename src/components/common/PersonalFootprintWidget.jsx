import React, { useState } from "react";
import { Sparkles, Video, Cpu, PhoneCall, CreditCard, Mail, Clock, Zap } from "lucide-react";

const DAILY_ACTIVITIES = [
  {
    id: "stream4k",
    label: "30 Mins 4K Video (Netflix/YouTube)",
    icon: Video,
    megabytes: 3500,
    photonsBillions: 14200,
    cableUsed: "Amitié / MAREA / FASTER CDN Edge"
  },
  {
    id: "ai_prompts",
    label: "20 Cloud AI / LLM Queries",
    icon: Cpu,
    megabytes: 45,
    photonsBillions: 185,
    cableUsed: "Grace Hopper / Dunant Hyperscale Trunk"
  },
  {
    id: "zoom_call",
    label: "1 Hour International Video Call",
    icon: PhoneCall,
    megabytes: 1200,
    photonsBillions: 4850,
    cableUsed: "2Africa / SeaMeWe-5 Low-Latency Path"
  },
  {
    id: "finance",
    label: "5 Card Swipes / Venmo / Stock Trades",
    icon: CreditCard,
    megabytes: 2,
    photonsBillions: 8,
    cableUsed: "Apollo / EXA Express Financial Corridor"
  },
  {
    id: "messages",
    label: "100 WhatsApp / iMessage / Emails",
    icon: Mail,
    megabytes: 28,
    photonsBillions: 112,
    cableUsed: "Global Subsea Mesh Backbone"
  }
];

export default function PersonalFootprintWidget() {
  const [selectedIds, setSelectedIds] = useState(["stream4k", "ai_prompts", "finance"]);

  const toggleActivity = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const activeItems = DAILY_ACTIVITIES.filter((a) => selectedIds.includes(a.id));
  const totalMB = activeItems.reduce((sum, a) => sum + a.megabytes, 0);
  const totalPhotonsB = activeItems.reduce((sum, a) => sum + a.photonsBillions, 0);

  // Speed comparison: Modern 400 Tbps subsea cable vs 1858 Telegraph (0.1 words/min ≈ 1 byte every 10 mins)
  const modernTimeMicroseconds = ((totalMB * 8) / 400000000) * 1000000;
  const telegraphYears = Math.max(0.1, (totalMB * 1048576 * 10) / (60 * 24 * 365));

  return (
    <div className="glass-panel rounded-3xl p-6 md:p-8 border border-laser-cyan/30 my-16 max-w-4xl mx-auto shadow-2xl space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-laser-cyan flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5" /> Personal Subsea Telemetry Calculator
          </span>
          <h3 className="font-display text-2xl font-bold text-white mt-1">
            How Much Glass Light Did You Fire Across the Seabed Today?
          </h3>
        </div>
        <span className="text-xs font-mono text-slate-400">
          Click activities below to toggle your daily footprint
        </span>
      </div>

      {/* Activity Toggle Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {DAILY_ACTIVITIES.map((item) => {
          const Icon = item.icon;
          const isSelected = selectedIds.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggleActivity(item.id)}
              className={`p-3.5 rounded-2xl border text-left transition-all flex items-start gap-3 ${
                isSelected
                  ? "bg-laser-cyan/15 border-laser-cyan text-white shadow-[0_0_15px_rgba(0,242,254,0.2)]"
                  : "bg-abyss-950/70 border-slate-800 text-slate-400 hover:border-slate-700"
              }`}
            >
              <div
                className={`p-2 rounded-xl mt-0.5 ${
                  isSelected ? "bg-laser-cyan text-abyss-950" : "bg-slate-800 text-slate-400"
                }`}
              >
                <Icon className="w-4 h-4" />
              </div>
              <div>
                <div className="font-display font-semibold text-xs sm:text-sm leading-snug">
                  {item.label}
                </div>
                <div className="text-[11px] font-mono text-laser-cyan mt-1">
                  {item.megabytes.toLocaleString()} MB • {item.photonsBillions.toLocaleString()}B Photons
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Output Readout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
        <div className="p-4 rounded-2xl bg-abyss-950 border border-slate-800">
          <div className="text-[10px] font-mono uppercase text-slate-400">
            Your Daily Subsea Payload
          </div>
          <div className="font-display text-2xl md:text-3xl font-bold text-white mt-1">
            {(totalMB / 1000).toFixed(2)}{" "}
            <span className="text-sm font-mono text-laser-cyan">GB</span>
          </div>
          <div className="text-xs text-slate-400 mt-1">
            {totalPhotonsB.toLocaleString()} Billion infrared laser pulses
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-abyss-950 border border-laser-cyan/40">
          <div className="text-[10px] font-mono uppercase text-laser-cyan flex items-center gap-1">
            <Zap className="w-3 h-3" /> Time on Modern 400 Tbps Cable
          </div>
          <div className="font-display text-2xl md:text-3xl font-bold text-laser-cyan mt-1">
            {modernTimeMicroseconds.toFixed(1)}{" "}
            <span className="text-sm font-mono">microseconds</span>
          </div>
          <div className="text-xs text-slate-400 mt-1">
            Transmitted across 16 pairs of silica glass
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-abyss-950 border border-amber-400/40">
          <div className="text-[10px] font-mono uppercase text-amber-400 flex items-center gap-1">
            <Clock className="w-3 h-3" /> Time on 1858 Telegraph Cable
          </div>
          <div className="font-display text-2xl md:text-3xl font-bold text-amber-400 mt-1">
            {Math.round(telegraphYears).toLocaleString()}{" "}
            <span className="text-sm font-mono">years</span>
          </div>
          <div className="text-xs text-slate-400 mt-1">
            At 1858 copper telegraph speed (0.1 words/min)
          </div>
        </div>
      </div>
    </div>
  );
}
