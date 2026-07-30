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
    sm:   { height: 32, fontSize: 22, letterSpacing: 1.5, width: 105 },
    md:   { height: 40, fontSize: 28, letterSpacing: 2,   width: 135 },
    lg:   { height: 52, fontSize: 36, letterSpacing: 2.5, width: 175 },
    xl:   { height: 72, fontSize: 50, letterSpacing: 3.5, width: 240 },
    "2xl":{ height: 88, fontSize: 62, letterSpacing: 4.5, width: 300 },
  };

  const { height, fontSize, letterSpacing, width } = sizeMap[size];
  const teamColor = lightMode ? "#0F172A" : "#FFFFFF";
  const zColor = "#3B82F6";
  const baselineY = height * 0.76;

  return (
    <div
      className={`inline-flex items-center select-none ${className}`}
      style={{ height }}
    >
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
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
        >
          <tspan fill={teamColor}>TEAM</tspan>
          <tspan fill={zColor}>Z</tspan>
        </text>
      </svg>
    </div>
  );
}
