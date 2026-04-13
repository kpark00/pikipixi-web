"use client";

import { useState } from "react";

interface ColorSwatchProps {
  name: string;
  nameEn: string;
  hex: string;
  lab: string;
  pantone?: string;
  oklch?: string;
  role: string;
  ratio: string;
  wcag?: string;
  large?: boolean;
}

export function ColorSwatch({
  name,
  nameEn,
  hex,
  lab,
  pantone,
  oklch,
  role,
  ratio,
  wcag,
  large = false,
}: ColorSwatchProps) {
  const [copied, setCopied] = useState<string | null>(null);

  const copyValue = (label: string, value: string) => {
    navigator.clipboard.writeText(value);
    setCopied(label);
    setTimeout(() => setCopied(null), 1500);
  };

  const isLight =
    hex === "#FFFFFF" || hex === "#FEF3E2" || hex === "#F5F0E8" || hex === "#FAF5EF";

  return (
    <div className={`group ${large ? "col-span-2" : ""}`}>
      <div
        className="rounded-2xl aspect-[4/3] mb-3 relative overflow-hidden cursor-pointer transition-shadow hover:shadow-lg"
        style={{ backgroundColor: hex }}
        onClick={() => copyValue("HEX", hex)}
      >
        <div
          className={`absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity ${
            isLight ? "bg-black/5" : "bg-white/10"
          }`}
        >
          <span
            className={`text-xs font-medium px-3 py-1 rounded-full ${
              isLight
                ? "bg-charcoal/80 text-white"
                : "bg-white/80 text-charcoal"
            }`}
          >
            {copied === "HEX" ? "Copied!" : "Click to copy HEX"}
          </span>
        </div>
        {ratio && (
          <span
            className={`absolute top-3 right-3 text-[10px] font-bold tracking-wider ${
              isLight ? "text-charcoal/30" : "text-white/40"
            }`}
          >
            {ratio}
          </span>
        )}
      </div>

      <div className="space-y-1">
        <div className="flex items-baseline gap-2">
          <span className="text-sm font-bold text-charcoal">{name}</span>
          <span className="text-xs text-slate">{nameEn}</span>
        </div>
        <p className="text-xs text-slate">{role}</p>

        <div className="flex flex-wrap gap-1 mt-2">
          <button
            onClick={() => copyValue("HEX", hex)}
            className="text-[10px] font-mono bg-gray-100 hover:bg-gray-200 rounded px-1.5 py-0.5 text-charcoal transition-colors"
          >
            {copied === "HEX" ? "Copied!" : hex}
          </button>
          <button
            onClick={() => copyValue("LAB", lab)}
            className="text-[10px] font-mono bg-gray-100 hover:bg-gray-200 rounded px-1.5 py-0.5 text-charcoal transition-colors"
          >
            {copied === "LAB" ? "Copied!" : `LAB ${lab}`}
          </button>
          {pantone && (
            <button
              onClick={() => copyValue("Pantone", pantone)}
              className="text-[10px] font-mono bg-gray-100 hover:bg-gray-200 rounded px-1.5 py-0.5 text-charcoal transition-colors"
            >
              {copied === "Pantone" ? "Copied!" : pantone}
            </button>
          )}
          {oklch && (
            <button
              onClick={() => copyValue("OKLCH", oklch)}
              className="text-[10px] font-mono bg-gray-100 hover:bg-gray-200 rounded px-1.5 py-0.5 text-charcoal transition-colors"
            >
              {copied === "OKLCH" ? "Copied!" : oklch}
            </button>
          )}
        </div>
        {wcag && (
          <p className="text-[10px] text-teal mt-1">WCAG: {wcag}</p>
        )}
      </div>
    </div>
  );
}
