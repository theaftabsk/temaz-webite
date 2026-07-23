"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight, Activity } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Industries", href: "/industries" },
  { name: "Case Studies", href: "/case-studies" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile drawer on route changes
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const isHomePage = pathname === "/";
  const isDark = isHomePage && !scrolled;

  const headerBgClass = isDark
    ? "py-5 bg-[#050508]/80 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/20"
    : scrolled
    ? "py-3.5 bg-white/90 backdrop-blur-md border-b border-black/10 shadow-sm"
    : "py-5 bg-white/80 backdrop-blur-sm border-b border-black/5";

  const linkColorClass = isDark
    ? "text-slate-200 hover:text-white font-medium"
    : scrolled
    ? "text-slate-800 hover:text-primary font-medium"
    : "text-slate-800/90 hover:text-slate-950 font-medium";

  const auditBtnClass = isDark
    ? "text-white border-white/20 hover:bg-white/10 hover:border-white/40"
    : "text-slate-900 border-black/15 hover:bg-black/5 hover:border-black/30";

  const bookBtnClass = isDark
    ? "px-5 py-2.5 text-[14px] font-bold text-slate-950 bg-[#D9A74A] rounded-full hover:bg-[#C5963E] flex items-center gap-1.5 transition-all duration-200 group active:scale-95 shadow-[0_4px_14px_rgba(217,167,74,0.35)]"
    : "px-5 py-2.5 text-[14px] font-semibold text-white bg-primary rounded-full hover:bg-primary/95 flex items-center gap-1.5 transition-all duration-200 group active:scale-95 btn-glow";

  const toggleClass = isDark ? "text-white hover:bg-white/10" : "text-slate-900 hover:bg-black/5";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${headerBgClass}`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Pure Clean Logo Text Mark (No Icon) */}
          <Link href="/" className="flex items-center group">
            <span
              className={`font-space text-2xl sm:text-3xl font-extrabold tracking-tight transition-colors duration-200 ${
                isDark ? "text-white" : "text-slate-950"
              }`}
            >
              TEAM<span className={isDark ? "text-blue-400" : "text-blue-600"}>Z</span>
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative py-2 font-inter text-[15px] font-medium transition-colors duration-200 ${linkColorClass}`}
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="navActiveLine"
                      className={`absolute bottom-0 left-0 right-0 h-0.5 ${
                        isDark
                          ? "bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.6)]"
                          : "bg-primary shadow-[0_0_8px_rgba(79,70,229,0.3)]"
                      }`}
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Action Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              href="/audit"
              className={`px-5 py-2.5 text-[14px] font-semibold rounded-full transition-all duration-200 border ${auditBtnClass}`}
            >
              Free Growth Audit
            </Link>
            <Link href="/contact" className={bookBtnClass}>
              <span>Book Session</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
          </div>

          {/* Mobile Hamburguer Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors focus:outline-none ${toggleClass}`}
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className={`fixed inset-x-0 top-[72px] z-30 lg:hidden flex flex-col p-6 gap-6 ${
              isDark
                ? "bg-[#050508]/95 backdrop-blur-xl border-b border-white/10 text-white shadow-2xl"
                : "bg-white/95 backdrop-blur-lg border-b border-black/5 shadow-xl text-slate-900"
            }`}
          >
            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`text-lg font-medium py-1 transition-colors duration-200 ${
                      isActive
                        ? isDark
                          ? "text-amber-400 pl-2 border-l-2 border-amber-400 font-bold"
                          : "text-primary pl-2 border-l-2 border-primary font-bold"
                        : isDark
                        ? "text-slate-200 hover:text-white"
                        : "text-slate-700 hover:text-slate-950"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            <div
              className={`flex flex-col gap-3 pt-4 border-t ${
                isDark ? "border-white/10" : "border-black/5"
              }`}
            >
              <Link
                href="/audit"
                className={`w-full text-center py-3 text-[15px] font-semibold rounded-full transition-all duration-200 border ${
                  isDark
                    ? "text-white border-white/20 hover:bg-white/10"
                    : "text-slate-900 border-black/10 hover:bg-black/5 hover:border-black/20"
                }`}
              >
                Free Growth Audit
              </Link>
              <Link
                href="/contact"
                className={`w-full text-center py-3 text-[15px] font-bold rounded-full flex items-center justify-center gap-1.5 transition-all duration-200 ${
                  isDark
                    ? "text-slate-950 bg-[#D9A74A] hover:bg-[#C5963E]"
                    : "text-white bg-primary hover:bg-primary/95 btn-glow"
                }`}
              >
                <span>Book Free Session</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
