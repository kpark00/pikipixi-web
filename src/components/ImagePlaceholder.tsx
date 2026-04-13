"use client";

import { useState } from "react";

interface ImagePlaceholderProps {
  alt: string;
  prompt: string;
  aspect?: "square" | "landscape" | "portrait" | "wide";
  className?: string;
  bgColor?: string;
}

const aspectClasses = {
  square: "aspect-square",
  landscape: "aspect-[4/3]",
  portrait: "aspect-[3/4]",
  wide: "aspect-[16/9]",
};

export function ImagePlaceholder({
  alt,
  prompt,
  aspect = "landscape",
  className = "",
  bgColor,
}: ImagePlaceholderProps) {
  const [showPrompt, setShowPrompt] = useState(false);

  return (
    <div
      className={`relative overflow-hidden rounded-2xl ${aspectClasses[aspect]} ${className}`}
      style={{
        background: bgColor || "linear-gradient(135deg, #FEF3E2 0%, #E8967A20 50%, #3B9C9410 100%)",
      }}
    >
      {/* Decorative pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <svg width="100%" height="100%">
          <pattern id={`grid-${alt.slice(0, 8)}`} width="40" height="40" patternUnits="userSpaceOnUse">
            <circle cx="20" cy="20" r="1" fill="#374151" />
          </pattern>
          <rect width="100%" height="100%" fill={`url(#grid-${alt.slice(0, 8)})`} />
        </svg>
      </div>

      {/* Center label */}
      <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
        <p className="text-xs tracking-widest uppercase text-charcoal/30 mb-2">
          Image Placeholder
        </p>
        <p className="text-sm text-charcoal/50 max-w-[280px] leading-relaxed">
          {alt}
        </p>
      </div>

      {/* Prompt toggle */}
      <button
        onClick={() => setShowPrompt(!showPrompt)}
        className="absolute bottom-3 right-3 text-[10px] tracking-wide uppercase px-2 py-1 rounded bg-charcoal/5 text-charcoal/30 hover:bg-charcoal/10 hover:text-charcoal/50 transition-colors"
      >
        {showPrompt ? "Hide" : "AI Prompt"}
      </button>

      {/* Prompt overlay */}
      {showPrompt && (
        <div className="absolute inset-0 bg-charcoal/90 p-6 flex items-center justify-center">
          <div className="max-w-sm">
            <p className="text-[10px] tracking-widest uppercase text-teal mb-3">
              Gemini / Midjourney Prompt
            </p>
            <p className="text-xs text-white/70 leading-relaxed font-mono">
              {prompt}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
