"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, AlertTriangle, Home, Terminal } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative bg-background-custom text-white pt-40 pb-24 flex items-center justify-center min-h-screen overflow-hidden">
      {/* Background spotlights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] rounded-full bg-danger/5 filter blur-[150px] pointer-events-none" />

      <div className="max-w-2xl mx-auto px-6 relative z-10 text-center space-y-8">
        
        {/* Warning Icon */}
        <div className="w-16 h-16 rounded-full bg-danger/10 border border-danger/20 text-danger flex items-center justify-center mx-auto shadow-lg shadow-danger/10 animate-bounce">
          <AlertTriangle className="w-8 h-8" />
        </div>

        <div className="space-y-3">
          <span className="text-[12px] uppercase font-bold text-danger font-space tracking-widest block">
            Error Code: 404
          </span>
          <h1 className="font-space text-4xl sm:text-5xl font-extrabold text-white leading-tight">
            Growth Pipeline Broken
          </h1>
          <p className="text-sm sm:text-base text-muted-custom leading-relaxed font-inter max-w-md mx-auto">
            The route you are looking for has been relocated or does not exist. Check parameters or return to baseline.
          </p>
        </div>

        {/* Technical diagnosis terminal */}
        <div className="p-6 rounded-2xl bg-black border border-white/5 text-left font-mono text-[12px] text-danger max-w-md mx-auto space-y-1">
          <div className="flex items-center gap-1.5 text-muted-custom mb-2">
            <Terminal className="w-3.5 h-3.5 text-danger" />
            <span>Diagnostic log</span>
          </div>
          <div>[WARN] Router matching failed.</div>
          <div>[WARN] Query: request_uri not found in data directories.</div>
          <div>[INFO] Check: /about, /services, /industries, /case-studies</div>
          <div className="text-secondary">[OK] Connection to core growth server is online.</div>
        </div>

        {/* Action Links */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-sm mx-auto">
          <Link
            href="/"
            className="w-full sm:w-auto px-6 py-3.5 text-sm font-semibold text-white bg-primary rounded-full hover:bg-primary/95 flex items-center justify-center gap-2 transition-all duration-200"
          >
            <Home className="w-4 h-4" />
            <span>Return Home</span>
          </Link>
          <Link
            href="/contact"
            className="w-full sm:w-auto px-6 py-3.5 text-sm font-semibold text-white/90 border border-white/10 rounded-full hover:bg-white/5 hover:border-white/20 flex items-center justify-center gap-1.5 transition-all duration-200"
          >
            <span>Book Strategy Session</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </main>
  );
}
