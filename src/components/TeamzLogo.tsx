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
    sm:   { height: 32, fontSize: 22, letterSpacing: 2,   gap: 6 },
    md:   { height: 40, fontSize: 28, letterSpacing: 2.5, gap: 8 },
    lg:   { height: 52, fontSize: 36, letterSpacing: 3,   gap: 10 },
    xl:   { height: 72, fontSize: 50, letterSpacing: 4,   gap: 14 },
    "2xl":{ height: 88, fontSize: 62, letterSpacing: 5,   gap: 18 },
  };

  const { height, fontSize, letterSpacing, gap } = sizeMap[size];
  // Calculate width with ample space for "TEAM" + gap + "Z"
  const totalWidth = fontSize * 0.72 * 5 + letterSpacing * 4 + gap;
  const teamColor = lightMode ? "#0F172A" : "#FFFFFF";
  const zColor = "#3B82F6";
  const baselineY = height * 0.76;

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
        <text
          x="0"
          y={baselineY}
          fontFamily="'Outfit', -apple-system, sans-serif"
          fontSize={fontSize}
          fontWeight="900"
          letterSpacing={letterSpacing}
          style={{ fontVariantNumeric: "tabular-nums" }}
        >
          <tspan fill={teamColor}>TEAM</tspan>
          <tspan fill={zColor} dx={gap}>Z</tspan>
        </text>
      </svg>
    </div>
  );
}
