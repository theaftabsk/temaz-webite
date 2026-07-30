"use client";

import React from "react";

interface TeamzLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl" | "2xl";
  lightMode?: boolean;
}

export default function TeamzLogo({
  className = "",
  size = "md",
  lightMode = false,
}: TeamzLogoProps) {
  const sizeMap = {
    sm:  { height: 32,  fontSize: 22, letterSpacing: 2 },
    md:  { height: 40,  fontSize: 28, letterSpacing: 2.5 },
    lg:  { height: 52,  fontSize: 36, letterSpacing: 3 },
    xl:  { height: 72,  fontSize: 50, letterSpacing: 4 },
    "2xl":{ height: 88, fontSize: 62, letterSpacing: 5 },
  };

  const { height, fontSize, letterSpacing } = sizeMap[size];
  // TEAM width ≈ 4 chars × (fontSize * 0.68) + spacing; Z ≈ fontSize * 0.62
  const teamWidth = fontSize * 0.68 * 4 + letterSpacing * 3;
  const zWidth = fontSize * 0.68;
  const totalWidth = teamWidth + letterSpacing + zWidth + 4;
  const teamColor = lightMode ? "#0F172A" : "#FFFFFF";
  const zColor = "#3B82F6";
  const baselineY = height * 0.75;

  return (
    <div
      className={`inline-flex items-center select-none ${className}`}
      style={{ height }}
    >
      <svg
        width={totalWidth}
        height={height}
        viewBox={`0 0 ${totalWidth} ${height}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="TEAMZ Logo"
        role="img"
      >
        {/* TEAM — white (or dark in lightMode) */}
        <text
          x="0"
          y={baselineY}
          fontFamily="'Space Grotesk', 'Inter', 'Open Sans', sans-serif"
          fontSize={fontSize}
          fontWeight="800"
          letterSpacing={letterSpacing}
          fill={teamColor}
          style={{ fontVariantNumeric: "tabular-nums" }}
        >
          TEAM
        </text>

        {/* Z — brand electric blue */}
        <text
          x={teamWidth + letterSpacing * 0.25}
          y={baselineY}
          fontFamily="'Space Grotesk', 'Inter', 'Open Sans', sans-serif"
          fontSize={fontSize}
          fontWeight="800"
          fill={zColor}
        >
          Z
        </text>
      </svg>
    </div>
  );
}
