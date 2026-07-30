"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Cpu, Layers } from "lucide-react";

export default function Numbers() {
  return (
    <section
      style={{
        background: "linear-gradient(180deg, #E6F0FF 0%, #F3F7FE 60%, #F0F4FF 100%)",
        padding: "4.5rem 0 5rem",
        position: "relative",
      }}
    >
      <div className="container">

        {/* 2 Feature Cards Row (Apple iOS Liquid Glass) */}
        <div className="stats-feature-grid">
          {/* Feature Card 1 */}
          <div className="scroll-reveal feature-glass-card">
            <div className="feature-card-graphic flex items-center justify-center">
              <svg
                width="140"
                height="70"
                viewBox="0 0 140 70"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M10 50 Q 35 10, 70 40 T 130 20"
                  stroke="url(#waveGrad1)"
                  strokeWidth="4"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M10 35 Q 45 55, 80 20 T 130 45"
                  stroke="url(#waveGrad2)"
                  strokeWidth="3"
                  strokeDasharray="4 4"
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.7"
                />
                <defs>
                  <linearGradient id="waveGrad1" x1="0" y1="0" x2="140" y2="0">
                    <stop offset="0%" stopColor="#8B5CF6" />
                    <stop offset="100%" stopColor="#3B82F6" />
                  </linearGradient>
                  <linearGradient id="waveGrad2" x1="0" y1="0" x2="140" y2="0">
                    <stop offset="0%" stopColor="#06B6D4" />
                    <stop offset="100%" stopColor="#3B82F6" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <div className="feature-card-content">
              <div style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", padding: "0.25rem 0.75rem", borderRadius: 9999, background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.2)", color: "#2563EB", fontSize: "0.68rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "0.6rem" }}>
                <Cpu className="w-3 h-3" />
                Integration System
              </div>
              <h3 className="feature-card-title font-outfit">
                Meet TEAMZ Engine
              </h3>
              <p className="feature-card-desc">
                Our custom growth integration portal that helps brand partners lock catalog visibility, reconcile return pipelines, and scale sales. Don&apos;t scale alone.
              </p>
              <Link href="/services" className="feature-card-link font-outfit group">
                <span>Explore Engine</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Feature Card 2 */}
          <div className="scroll-reveal feature-glass-card">
            <div className="feature-card-graphic flex items-center justify-center">
              <svg
                width="120"
                height="70"
                viewBox="0 0 120 70"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle
                  cx="45"
                  cy="35"
                  r="26"
                  stroke="url(#circGrad1)"
                  strokeWidth="3.5"
                  fill="none"
                />
                <circle
                  cx="75"
                  cy="35"
                  r="26"
                  stroke="url(#circGrad2)"
                  strokeWidth="3.5"
                  fill="none"
                />
                <defs>
                  <linearGradient id="circGrad1" x1="0" y1="0" x2="70" y2="70">
                    <stop offset="0%" stopColor="#3B82F6" />
                    <stop offset="100%" stopColor="#06B6D4" />
                  </linearGradient>
                  <linearGradient id="circGrad2" x1="0" y1="0" x2="70" y2="70">
                    <stop offset="0%" stopColor="#8B5CF6" />
                    <stop offset="100%" stopColor="#3B82F6" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <div className="feature-card-content">
              <div style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", padding: "0.25rem 0.75rem", borderRadius: 9999, background: "rgba(6,182,212,0.1)", border: "1px solid rgba(6,182,212,0.2)", color: "#0891B2", fontSize: "0.68rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "0.6rem" }}>
                <Layers className="w-3 h-3" />
                Infrastructure Network
              </div>
              <h3 className="feature-card-title font-outfit">
                Fulfillment Network
              </h3>
              <p className="feature-card-desc">
                Operating across 12+ states with custom warehouse protocols and returns rules matching platform SLA guidelines across India and global markets.
              </p>
              <Link href="/services" className="feature-card-link font-outfit group">
                <span>Explore Network</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        /* 2 Feature Cards */
        .stats-feature-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
        }

        .feature-glass-card {
          background: rgba(255, 255, 255, 0.78);
          backdrop-filter: blur(24px) saturate(190%);
          -webkit-backdrop-filter: blur(24px) saturate(190%);
          border: 1.5px solid rgba(255, 255, 255, 0.8);
          border-radius: 28px;
          padding: 2.25rem;
          display: flex;
          align-items: center;
          gap: 1.75rem;
          box-shadow: 0 14px 44px rgba(37, 99, 235, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.95);
          transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .feature-glass-card:hover {
          transform: translateY(-4px);
          background: #ffffff;
          box-shadow: 0 20px 48px rgba(37, 99, 235, 0.14);
          border-color: rgba(59, 130, 246, 0.3);
        }

        .feature-card-graphic {
          width: 130px;
          height: 100px;
          border-radius: 18px;
          background: rgba(239, 246, 255, 0.7);
          border: 1px solid rgba(219, 234, 254, 0.8);
          flex-shrink: 0;
        }

        .feature-card-content {
          flex: 1;
        }

        .feature-card-title {
          font-size: 1.35rem;
          font-weight: 800;
          color: #0B1428;
          margin-bottom: 0.5rem;
          letter-spacing: -0.02em;
        }

        .feature-card-desc {
          font-size: 0.88rem;
          color: #64748B;
          line-height: 1.6;
          margin-bottom: 1rem;
        }

        .feature-card-link {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.9rem;
          font-weight: 700;
          color: #2563EB;
          text-decoration: none;
        }

        @media (max-width: 1024px) {
          .stats-feature-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 640px) {
          .feature-glass-card {
            flex-direction: column;
            align-items: flex-start;
            gap: 1.25rem;
            padding: 1.75rem;
          }
          .feature-card-graphic {
            width: 100%;
            height: 90px;
          }
        }
      `}</style>
    </section>
  );
}
