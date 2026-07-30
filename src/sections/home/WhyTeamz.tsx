"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Sparkles, TrendingUp, ShieldCheck, Award, Zap, Users } from "lucide-react";
import { headerContainer, headerChild, vpOnce } from "@/lib/animations";

/* ─────────────────────────────────────────────────
   Animated Counter Component
   ───────────────────────────────────────────────── */
function AnimatedNumber({
  value,
  valColor,
}: {
  value: string;
  valColor: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -80px 0px" });
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (!isInView) return;

    const suffix = value.replace(/[0-9.]/g, "");
    const numStr = value.replace(/[^0-9.]/g, "");
    const target = parseFloat(numStr);

    if (isNaN(target)) {
      setDisplay(value);
      return;
    }

    const duration = 1800;
    const frameRate = 60;
    const totalFrames = Math.round((duration / 1000) * frameRate);
    let frame = 0;
    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

    const timer = setInterval(() => {
      frame++;
      const progress = easeOutCubic(frame / totalFrames);
      const current = Math.round(progress * target * 10) / 10;
      const formatted = Number.isInteger(target) ? Math.floor(current) : current;
      setDisplay(`${formatted}${suffix}`);

      if (frame >= totalFrames) {
        setDisplay(value);
        clearInterval(timer);
      }
    }, 1000 / frameRate);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <span ref={ref} style={{ color: valColor }}>
      {display}
    </span>
  );
}

/* ─────────────────────────────────────────────────
   5 Impact Cards Data
   ───────────────────────────────────────────────── */
const impactCards = [
  {
    icon: Users,
    value: "200+",
    label: "BUSINESSES SCALED",
    valColor: "#22D3EE",
    labelColor: "rgba(255,255,255,0.85)",
    bg: "rgba(11, 20, 40, 0.85)",
    border: "1.5px solid rgba(255, 255, 255, 0.16)",
    shadow: "0 20px 50px rgba(4, 12, 34, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.25)",
    glowColor: "rgba(6, 182, 212, 0.3)",
    badgeBg: "rgba(6, 182, 212, 0.18)",
    badgeColor: "#67E8F9",
  },
  {
    icon: TrendingUp,
    value: "3x",
    label: "AVG. REVENUE GROWTH",
    valColor: "#1D4ED8",
    labelColor: "#1E293B",
    bg: "rgba(255, 255, 255, 0.82)",
    border: "1.5px solid rgba(255, 255, 255, 0.85)",
    shadow: "0 16px 44px rgba(37, 99, 235, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.95)",
    glowColor: "rgba(59, 130, 246, 0.18)",
    badgeBg: "rgba(59, 130, 246, 0.12)",
    badgeColor: "#2563EB",
  },
  {
    icon: ShieldCheck,
    value: "98%",
    label: "CLIENT RETENTION",
    valColor: "#0F172A",
    labelColor: "#475569",
    bg: "rgba(255, 255, 255, 0.8)",
    border: "1.5px solid rgba(255, 255, 255, 0.85)",
    shadow: "0 16px 44px rgba(15, 23, 42, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.95)",
    glowColor: "rgba(6, 182, 212, 0.15)",
    badgeBg: "rgba(15, 23, 42, 0.08)",
    badgeColor: "#0F172A",
  },
  {
    icon: Award,
    value: "5+",
    label: "YEARS EXCELLENCE",
    valColor: "#FFFFFF",
    labelColor: "rgba(255,255,255,0.9)",
    bg: "linear-gradient(135deg, rgba(79,70,229,0.92) 0%, rgba(67,56,202,0.92) 100%)",
    border: "1.5px solid rgba(255, 255, 255, 0.28)",
    shadow: "0 20px 50px rgba(79, 70, 229, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.4)",
    glowColor: "rgba(165, 180, 252, 0.35)",
    badgeBg: "rgba(255, 255, 255, 0.18)",
    badgeColor: "#C7D2FE",
  },
  {
    icon: Zap,
    value: "10M+",
    label: "QUALIFIED LEADS",
    valColor: "#FFFFFF",
    labelColor: "rgba(255,255,255,0.9)",
    bg: "linear-gradient(135deg, rgba(37,99,235,0.92) 0%, rgba(29,78,216,0.92) 100%)",
    border: "1.5px solid rgba(255, 255, 255, 0.28)",
    shadow: "0 20px 50px rgba(37, 99, 235, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.4)",
    glowColor: "rgba(147, 197, 253, 0.35)",
    badgeBg: "rgba(255, 255, 255, 0.18)",
    badgeColor: "#BFDBFE",
  },
];

// Double array for smooth infinite marquee loop
const marqueeItems = [...impactCards, ...impactCards, ...impactCards];

export default function WhyTeamz() {
  return (
    <section
      id="about-us"
      style={{
        background: "linear-gradient(180deg, #F0F4FF 0%, #F8FAFC 100%)",
        padding: "6.5rem 0 7.5rem",
        position: "relative",
        overflow: "hidden",
        scrollMarginTop: "100px",
        borderBottom: "1px solid #E2E8F0",
      }}
    >
      {/* Liquid background ambient glow orbs */}
      <div style={{
        position: "absolute", top: "20%", left: "50%",
        transform: "translateX(-50%)",
        width: 800, height: 400, borderRadius: "50%",
        background: "radial-gradient(ellipse, rgba(59,130,246,0.08) 0%, transparent 70%)",
        filter: "blur(100px)", pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", bottom: "10%", right: "10%",
        width: 400, height: 400, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(6,182,212,0.07) 0%, transparent 70%)",
        filter: "blur(90px)", pointerEvents: "none",
      }} />

      <div style={{ position: "relative", zIndex: 1 }}>

        {/* ── Header ── */}
        <motion.div
          className="text-center container"
          style={{ maxWidth: 740, margin: "0 auto 4.5rem" }}
          variants={headerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={vpOnce}
        >
          <motion.div variants={headerChild} style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", padding: "0.4rem 1.1rem", borderRadius: 9999, background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.2)", color: "#2563EB", fontSize: "0.7rem", fontWeight: 800, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: "1.25rem", backdropFilter: "blur(10px)" }}>
            <Sparkles className="w-3.5 h-3.5" style={{ color: "#06B6D4" }} />
            Our Impact &amp; Philosophy
          </motion.div>

          <motion.h2
            variants={headerChild}
            className="font-outfit"
            style={{
              fontSize: "clamp(2.2rem,5vw,3.8rem)",
              fontWeight: 900, color: "#0B1428",
              lineHeight: 1.08, letterSpacing: "-0.04em", marginBottom: "1.25rem",
            }}
          >
            Your growth. Our strategy.{" "}
            <span style={{
              background: "linear-gradient(120deg, #2563EB 0%, #06B6D4 100%)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
            }}>A world of possibilities.</span>
          </motion.h2>

          <motion.p
            variants={headerChild}
            className="font-outfit"
            style={{
              fontSize: "1.02rem", color: "#64748B",
              lineHeight: 1.75, maxWidth: 620, margin: "0 auto 2.25rem",
            }}
          >
            Digital transformation is complex. Growth shouldn&apos;t be. We bring clarity to chaos with high-converting web engineering, ROI-driven media buying, brand strategy, and AI automation that scales category leaders.
          </motion.p>

          <motion.div variants={headerChild}>
            <Link href="/about" className="our-story-btn font-outfit">
              <span>Our Story</span>
              <div className="our-story-arrow">
                <ArrowRight className="w-4 h-4" style={{ color: "#FFFFFF" }} />
              </div>
            </Link>
          </motion.div>
        </motion.div>

        {/* ── Continuous Liquid Glass Marquee Loop ── */}
        <div className="liquid-marquee-viewport">
          {/* Left & Right gradient fade masks */}
          <div className="liquid-marquee-fade-left" />
          <div className="liquid-marquee-fade-right" />

          <div className="liquid-marquee-track">
            {marqueeItems.map((card, i) => {
              const IconComp = card.icon;
              return (
                <div
                  key={i}
                  className="liquid-glass-card"
                  style={{
                    background: card.bg,
                    backdropFilter: "blur(24px) saturate(190%)",
                    WebkitBackdropFilter: "blur(24px) saturate(190%)",
                    border: card.border,
                    boxShadow: card.shadow,
                  }}
                >
                  {/* Inner glow orb */}
                  <div style={{
                    position: "absolute", top: -40, left: -40,
                    width: 140, height: 140, borderRadius: "50%",
                    background: card.glowColor,
                    filter: "blur(35px)", pointerEvents: "none",
                  }} />

                  {/* Icon badge */}
                  <div style={{
                    width: 34, height: 34, borderRadius: 10,
                    background: card.badgeBg, color: card.badgeColor,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    marginBottom: "0.5rem", position: "relative", zIndex: 1,
                    boxShadow: "inset 0 1px 0 rgba(255,255,255,0.4)"
                  }}>
                    <IconComp className="w-4 h-4 stroke-[2.2]" />
                  </div>

                  {/* Animated number */}
                  <div
                    className="impact-card-val font-outfit"
                    style={{ position: "relative", zIndex: 1, fontSize: "1.9rem", fontWeight: 900, lineHeight: 1, letterSpacing: "-0.04em", marginBottom: "0.35rem" }}
                  >
                    <AnimatedNumber value={card.value} valColor={card.valColor} />
                  </div>

                  {/* Label */}
                  <div
                    className="impact-card-label font-outfit"
                    style={{
                      color: card.labelColor,
                      position: "relative", zIndex: 1,
                      fontSize: "0.62rem", fontWeight: 800,
                      letterSpacing: "1px", textTransform: "uppercase",
                      lineHeight: 1.3, whiteSpace: "nowrap",
                    }}
                  >
                    {card.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      <style jsx>{`
        .liquid-marquee-viewport {
          position: relative;
          width: 100%;
          overflow: hidden;
          padding: 1.5rem 0;
        }

        .liquid-marquee-fade-left {
          position: absolute;
          top: 0; bottom: 0; left: 0;
          width: 120px;
          background: linear-gradient(90deg, #F0F4FF 0%, transparent 100%);
          z-index: 2;
          pointer-events: none;
        }

        .liquid-marquee-fade-right {
          position: absolute;
          top: 0; bottom: 0; right: 0;
          width: 120px;
          background: linear-gradient(-90deg, #F8FAFC 0%, transparent 100%);
          z-index: 2;
          pointer-events: none;
        }

        .liquid-marquee-track {
          display: flex;
          gap: 1.5rem;
          width: max-content;
          animation: liquidMarquee 35s linear infinite;
        }

        .liquid-marquee-viewport:hover .liquid-marquee-track {
          animation-play-state: paused;
        }

        .liquid-glass-card {
          width: 210px;
          height: 155px;
          flex-shrink: 0;
          border-radius: 22px;
          padding: 1.25rem 1rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          position: relative;
          overflow: hidden;
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease;
        }

        .liquid-glass-card:hover {
          transform: translateY(-5px) scale(1.03);
        }

        @keyframes liquidMarquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-33.333% - 0.75rem));
          }
        }

        @media (max-width: 768px) {
          .liquid-marquee-fade-left, .liquid-marquee-fade-right { width: 30px; }
          .liquid-glass-card { width: 170px; height: 135px; padding: 1rem 0.75rem; border-radius: 18px; }
        }
      `}</style>
    </section>
  );
}
