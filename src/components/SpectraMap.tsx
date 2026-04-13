"use client";

import { memo } from "react";

interface SpectraMapProps {
  width?: number;
  height?: number;
  color?: string;
  animated?: boolean;
  className?: string;
}

function SpectraMapInner({
  width = 400,
  height = 60,
  color = "#3B9C94",
  animated = true,
  className = "",
}: SpectraMapProps) {
  // Generate a smooth spectral waveform path
  const points = 80;
  const step = width / points;
  const mid = height / 2;

  let d = `M 0 ${mid}`;
  for (let i = 1; i <= points; i++) {
    const x = i * step;
    const y =
      mid +
      Math.sin(i * 0.3) * (height * 0.25) +
      Math.sin(i * 0.7) * (height * 0.12) +
      Math.cos(i * 0.15) * (height * 0.08);
    d += ` L ${x.toFixed(1)} ${y.toFixed(1)}`;
  }

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className={className}
      aria-hidden="true"
    >
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeDasharray="8 4"
        style={
          animated
            ? {
                animation: "spectra-flow 8s linear infinite",
              }
            : undefined
        }
      />
    </svg>
  );
}

export const SpectraMap = memo(SpectraMapInner);
