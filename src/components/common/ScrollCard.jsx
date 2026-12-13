// Glassmorphism narrative card component

import React from "react";

export default function ScrollCard({
  stepIndex = 0,
  eyebrow,
  title,
  variant = "default", // "default" | "danger" | "highlight"
  align = "left",      // "left" | "right" | "center"
  children
}) {
  const alignmentClasses = {
    left: "mr-auto",
    right: "ml-auto",
    center: "mx-auto"
  }[align];

  const panelStyle =
    variant === "danger"
      ? "glass-panel-danger border-l-4 border-l-laser-crimson"
      : variant === "highlight"
      ? "glass-panel border-l-4 border-l-laser-amber"
      : "glass-panel border-l-4 border-l-laser-cyan";

  return (
    <div
      data-step={stepIndex}
      className={`w-full max-w-xl ${alignmentClasses} my-36 md:my-52 transition-all duration-500`}
    >
      <div className={`${panelStyle} rounded-2xl p-6 md:p-8 shadow-2xl`}>
        {eyebrow && (
          <div className="flex items-center gap-2 mb-2.5">
            <span
              className={`inline-block w-2 h-2 rounded-full ${
                variant === "danger" ? "bg-laser-crimson animate-ping" : "bg-laser-cyan"
              }`}
            />
            <span
              className={`font-mono text-xs uppercase tracking-widest ${
                variant === "danger" ? "text-laser-crimson" : "text-laser-cyan"
              }`}
            >
              {eyebrow}
            </span>
          </div>
        )}

        {title && (
          <h3 className="font-display text-xl md:text-2xl font-bold text-white leading-snug mb-4">
            {title}
          </h3>
        )}

        <div className="text-slate-300 text-sm md:text-base leading-relaxed space-y-4">
          {children}
        </div>
      </div>
    </div>
  );
}