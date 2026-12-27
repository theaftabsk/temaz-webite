"use client";

import React from "react";

interface TeamzLogoProps {
  className?: string;
  size?: "xs" | "sm" | "md" | "lg";
  variant?: "dark" | "light"; // "dark" = dark text for light bg, "light" = white text for dark bg
  showWordmark?: boolean;
}

/**
 * TEAMZ Brand Logo
 * Uses the abstract T monogram as the primary brand symbol alongside the TEAMZ wordmark.
 */
export default function TeamzLogo({
  className = "",
  size = "md",
  variant = "dark",
  showWordmark = true,
}: TeamzLogoProps) {
  const sizeMap = {
    xs: { icon: 24, fontSize: 15, gap: 7 },
    sm: { icon: 28, fontSize: 18, gap: 8 },
    md: { icon: 34, fontSize: 21, gap: 10 },
    lg: { icon: 42, fontSize: 26, gap: 12 },
  };

  const { icon, fontSize, gap } = sizeMap[size];
  const textColor = variant === "light" ? "#FFFFFF" : "#10233E";
  const boxBg = variant === "light" ? "#FFFFFF" : "#10233E";
  const stemColor = variant === "light" ? "#10233E" : "#FFFFFF";
  const accentColor = "#368BD0";

  return (
    <span
      className={`inline-flex items-center select-none ${className}`}
      style={{ gap: `${gap}px` }}
    >
      {/* Abstract T Monogram */}
      <svg
        width={icon}
        height={icon}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="36" height="36" rx="9" fill={boxBg} />
        {/* Left & vertical stem of abstract T */}
        <path
          d="M8.5 11C8.5 10.1716 9.17157 9.5 10 9.5H20.5V14H19.5V25C19.5 25.8284 18.8284 26.5 18 26.5H15.5C14.6716 26.5 14 25.8284 14 25V14H10C9.17157 14 8.5 13.3284 8.5 12.5V11Z"
          fill={stemColor}
        />
        {/* Accent geometric right wing of abstract T */}
        <path
          d="M21.5 9.5H26C26.8284 9.5 27.5 10.1716 27.5 11V12.5C27.5 13.3284 26.8284 14 26 14H21.5V9.5Z"
          fill={accentColor}
        />
      </svg>

      {showWordmark && (
        <span
          style={{
            fontFamily: "var(--font-display), var(--font-sans), sans-serif",
            fontSize: `${fontSize}px`,
            fontWeight: 800,
            letterSpacing: "-0.03em",
            lineHeight: 1,
            color: textColor,
          }}
        >
          TEAM<span style={{ color: accentColor }}>Z</span>
        </span>
      )}
    </span>
  );
}
