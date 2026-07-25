"use client";

import React from "react";

interface TeamzLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  lightMode?: boolean; // If true, non-blue parts are dark slate instead of white
}

export default function TeamzLogo({
  className = "",
  size = "md",
  lightMode = false
}: TeamzLogoProps) {
  // Height sizing
  const heightMap = {
    sm: "h-6 sm:h-7",
    md: "h-7 sm:h-9",
    lg: "h-10 sm:h-12",
    xl: "h-14 sm:h-16"
  };

  const primaryColor = lightMode ? "#0F172A" : "#FFFFFF";

  return (
    <div className={`inline-flex items-center select-none ${heightMap[size]} ${className}`}>
      <svg
        viewBox="0 0 520 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-auto"
        aria-label="TEAMZ Logo"
      >
        {/* T */}
        <path
          d="M 0 10 H 70 V 30 H 46 V 110 H 24 V 30 H 0 V 10 Z"
          fill={primaryColor}
        />

        {/* E (Stylized 3 Parallel Horizontal Bars) */}
        <g transform="translate(85, 10)">
          <rect x="0" y="0" width="70" height="22" rx="2" fill={primaryColor} />
          <rect x="0" y="39" width="70" height="22" rx="2" fill={primaryColor} />
          <rect x="0" y="78" width="70" height="22" rx="2" fill={primaryColor} />
        </g>

        {/* A (Futuristic Inverted V / Chevron) */}
        <path
          d="M 215 10 L 255 110 H 230 L 215 70 L 200 110 H 175 L 215 10 Z"
          fill={primaryColor}
        />

        {/* M */}
        <path
          d="M 265 10 H 288 L 310 72 L 332 10 H 355 V 110 H 333 V 45 L 316 95 H 304 L 287 45 V 110 H 265 V 10 Z"
          fill={primaryColor}
        />

        {/* Z (Bold Electric Blue Accent) */}
        <path
          d="M 370 10 H 455 V 32 L 404 88 H 455 V 110 H 370 V 88 L 421 32 H 370 V 10 Z"
          fill="#1D68FE"
        />
      </svg>
    </div>
  );
}
