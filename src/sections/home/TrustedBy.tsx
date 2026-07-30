"use client";

import React from "react";
import { trustContent } from "@/data/homeContent";

// GOODLIFE-style: simple white section with label + subtitle only
// The marquee strip is already in Hero.tsx (hero-logo-strip)
// This section just acts as the transition "trusted partner" band

export default function TrustedBy() {
  return (
    <section
      style={{
        background: "#F8F9FB",
        borderTop: "1px solid #E5E7EB",
        borderBottom: "1px solid #E5E7EB",
        padding: "3rem 0",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 1.5rem",
          textAlign: "center",
        }}
      >
        {/* Section label */}
        <p
          style={{
            fontSize: "0.72rem",
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "2px",
            color: "#3B82F6",
            marginBottom: "0.5rem",
          }}
        >
          {trustContent.heading}
        </p>
        <p
          style={{
            fontSize: "1rem",
            color: "#6B7280",
            lineHeight: 1.7,
            maxWidth: 560,
            margin: "0 auto",
          }}
        >
          {trustContent.subheading}
        </p>

        {/* Blue divider line */}
        <div
          style={{
            height: 1,
            background:
              "linear-gradient(90deg, transparent 0%, rgba(59,130,246,0.35) 30%, rgba(59,130,246,0.35) 70%, transparent 100%)",
            marginTop: "2rem",
            maxWidth: 400,
            marginLeft: "auto",
            marginRight: "auto",
          }}
        />

        {/* Service tags row — simple inline pills */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.6rem",
            justifyContent: "center",
            marginTop: "1.5rem",
          }}
        >
          {trustContent.services.map((s, i) => (
            <span
              key={i}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem",
                padding: "0.35rem 1rem",
                borderRadius: 50,
                background: "#EFF6FF",
                border: "1px solid #BFDBFE",
                color: "#1E40AF",
                fontSize: "0.78rem",
                fontWeight: 600,
                whiteSpace: "nowrap",
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: "#3B82F6",
                  display: "inline-block",
                  flexShrink: 0,
                }}
              />
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
