"use client";

import React from "react";
import Image from "next/image";

interface TeamzLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl" | "2xl";
  lightMode?: boolean; // Kept for compatibility if used elsewhere, though not strictly needed for image
}

export default function TeamzLogo({
  className = "",
  size = "md",
  lightMode = false
}: TeamzLogoProps) {
  // Height sizing
  const heightMap = {
    sm: "h-8 sm:h-10",
    md: "h-10 sm:h-12",
    lg: "h-14 sm:h-16",
    xl: "h-20 sm:h-24",
    "2xl": "h-24 sm:h-32"
  };

  return (
    <div className={`inline-flex items-center select-none ${heightMap[size]} ${className}`}>
      <Image
        src="/logo.png"
        alt="TEAMZ Logo"
        width={800}
        height={200}
        priority
        className="h-full w-auto object-contain drop-shadow-md hover:drop-shadow-xl hover:scale-105 transition-all duration-300"
      />
    </div>
  );
}
