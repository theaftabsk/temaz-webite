"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ArrowRight, Menu, X, Code2, Layers, Smartphone } from "lucide-react";
import TeamzLogo from "@/components/TeamzLogo";

const serviceItems = [
  {
    name: "Custom Software Development",
    description: "Tailored software, portals, and workflow systems",
    href: "/services/custom-software-development",
    icon: Code2,
  },
  {
    name: "UI/UX Design",
    description: "User journeys, wireframes, and product interfaces",
    href: "/services/ui-ux-design",
    icon: Layers,
  },
  {
    name: "App Development",
    description: "Customer-facing and business mobile applications",
    href: "/services/app-development",
    icon: Smartphone,
  },
];

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services", hasDropdown: true },
  { name: "Industries", href: "/industries" },
  { name: "Our Work", href: "/our-work" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true);
  const pathname = usePathname();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isServiceActive = pathname.startsWith("/services");

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/88 backdrop-blur-xl border-b border-slate-200/70 shadow-sm h-16"
            : "bg-transparent h-20"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
          <div className="grid grid-cols-2 lg:grid-cols-12 items-center h-full">
            {/* LEFT: Logo */}
            <div className="lg:col-span-3 flex items-center">
              <Link href="/" className="flex items-center focus:outline-none">
                <TeamzLogo variant={scrolled ? "dark" : "light"} size="md" />
              </Link>
            </div>

            {/* CENTER: Floating Pill Navigation */}
            <nav
              className="hidden lg:flex lg:col-span-6 justify-center"
              aria-label="Main navigation"
            >
              <div
                className={`flex items-center gap-0.5 px-1.5 py-1 rounded-full border backdrop-blur-md transition-all ${
                  scrolled
                    ? "bg-[#F5F7FA]/90 border-slate-200/90 shadow-xs"
                    : "bg-white/10 border-white/20 shadow-lg shadow-black/10"
                }`}
              >
                {navLinks.map((link) => {
                  if (link.hasDropdown) {
                    return (
                      <div
                        key={link.name}
                        ref={dropdownRef}
                        className="relative"
                        onMouseEnter={() => setServicesOpen(true)}
                        onMouseLeave={() => setServicesOpen(false)}
                      >
                        <button
                          type="button"
                          onClick={() => setServicesOpen((prev) => !prev)}
                          aria-expanded={servicesOpen}
                          className={`inline-flex items-center gap-1 px-4 py-1.5 rounded-full text-sm font-semibold transition-all ${
                            scrolled
                              ? isServiceActive
                                ? "bg-white text-[#368BD0] shadow-xs"
                                : "text-slate-700 hover:text-[#10233E] hover:bg-white/70"
                              : isServiceActive
                              ? "bg-white/20 text-white"
                              : "text-white/85 hover:text-white hover:bg-white/12"
                          }`}
                        >
                          Services
                          <ChevronDown
                            className={`w-3.5 h-3.5 transition-transform duration-200 ${
                              servicesOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>

                        {servicesOpen && (
                          <div className="absolute left-0 top-full pt-2.5 w-80 z-50">
                            <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl p-2">
                              {serviceItems.map((item) => {
                                const Icon = item.icon;
                                const active = pathname === item.href;
                                return (
                                  <Link
                                    key={item.href}
                                    href={item.href}
                                    className={`flex items-start gap-3 p-3 rounded-xl transition-colors ${
                                      active
                                        ? "bg-[#EAF4FC] text-[#10233E]"
                                        : "hover:bg-[#F5F7FA] text-[#10233E]"
                                    }`}
                                  >
                                    <div className="w-9 h-9 rounded-lg bg-[#EAF4FC] text-[#368BD0] flex items-center justify-center shrink-0 mt-0.5">
                                      <Icon className="w-4.5 h-4.5" />
                                    </div>
                                    <div>
                                      <div className="text-sm font-semibold text-[#10233E]">
                                        {item.name}
                                      </div>
                                      <div className="text-xs text-slate-500 mt-0.5">
                                        {item.description}
                                      </div>
                                    </div>
                                  </Link>
                                );
                              })}
                              <div className="mt-1 pt-1 border-t border-slate-100">
                                <Link
                                  href="/services"
                                  className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-[#368BD0] hover:bg-[#EAF4FC]/60 transition-colors"
                                >
                                  View All Services
                                  <ArrowRight className="w-3.5 h-3.5" />
                                </Link>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  }

                  const active = pathname === link.href;
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      className={`px-4 py-1.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
                        scrolled
                          ? active
                            ? "bg-white text-[#368BD0] shadow-xs"
                            : "text-slate-700 hover:text-[#10233E] hover:bg-white/70"
                          : active
                          ? "bg-white/20 text-white"
                          : "text-white/85 hover:text-white hover:bg-white/12"
                      }`}
                    >
                      {link.name}
                    </Link>
                  );
                })}
              </div>
            </nav>

            {/* RIGHT: Primary CTA & Mobile Toggle */}
            <div className="lg:col-span-3 flex items-center justify-end gap-3">
              <Link
                href="/contact"
                className={`hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all ${
                  scrolled
                    ? "bg-[#368BD0] hover:bg-[#2B77B6] text-white shadow-md shadow-[#368BD0]/25"
                    : "bg-white/15 hover:bg-white/25 text-white border border-white/30 backdrop-blur-md"
                }`}
              >
                Discuss Your Project
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className={`lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border transition-colors ${
                  scrolled
                    ? "border-slate-200 bg-white text-[#10233E]"
                    : "border-white/30 bg-white/10 text-white backdrop-blur-md"
                }`}
                aria-label="Open menu"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-[#0A172A]/60 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-white shadow-2xl flex flex-col">
            <div className="flex items-center justify-between px-5 h-16 border-b border-slate-100">
              <TeamzLogo variant="dark" size="sm" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50"
                aria-label="Close menu"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5 space-y-1">
              <Link
                href="/"
                className={`block px-3.5 py-2.5 rounded-xl text-base font-semibold ${
                  pathname === "/" ? "bg-[#EAF4FC] text-[#368BD0]" : "text-[#10233E]"
                }`}
              >
                Home
              </Link>

              <div>
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-base font-semibold text-[#10233E]"
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileServicesOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileServicesOpen && (
                  <div className="ml-3 pl-3 border-l border-slate-200 space-y-1 my-1">
                    {serviceItems.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`block px-3 py-2 rounded-lg text-sm font-medium ${
                          pathname === item.href
                            ? "bg-[#EAF4FC] text-[#368BD0]"
                            : "text-slate-600 hover:text-[#10233E]"
                        }`}
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/industries"
                className={`block px-3.5 py-2.5 rounded-xl text-base font-semibold ${
                  pathname === "/industries" ? "bg-[#EAF4FC] text-[#368BD0]" : "text-[#10233E]"
                }`}
              >
                Industries
              </Link>
              <Link
                href="/our-work"
                className={`block px-3.5 py-2.5 rounded-xl text-base font-semibold ${
                  pathname === "/our-work" ? "bg-[#EAF4FC] text-[#368BD0]" : "text-[#10233E]"
                }`}
              >
                Our Work
              </Link>
              <Link
                href="/about"
                className={`block px-3.5 py-2.5 rounded-xl text-base font-semibold ${
                  pathname === "/about" ? "bg-[#EAF4FC] text-[#368BD0]" : "text-[#10233E]"
                }`}
              >
                About
              </Link>
              <Link
                href="/contact"
                className={`block px-3.5 py-2.5 rounded-xl text-base font-semibold ${
                  pathname === "/contact" ? "bg-[#EAF4FC] text-[#368BD0]" : "text-[#10233E]"
                }`}
              >
                Contact
              </Link>
            </div>

            <div className="p-5 border-t border-slate-100 bg-[#F5F7FA]">
              <Link
                href="/contact"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#10233E] text-white text-sm font-semibold"
              >
                Discuss Your Project
                <ArrowRight className="w-4 h-4 text-[#368BD0]" />
              </Link>
              <p className="text-center text-xs text-slate-500 mt-3">
                Ideas to Digital Reality.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
