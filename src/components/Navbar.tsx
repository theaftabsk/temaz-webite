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
    const onScroll = () => setScrolled(window.scrollY > 12);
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
        className={`sticky top-0 z-50 w-full transition-all duration-200 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm"
            : "bg-white/90 backdrop-blur-sm border-b border-slate-100"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18">
            {/* Logo */}
            <Link href="/" className="flex items-center focus:outline-none">
              <TeamzLogo variant="dark" size="md" />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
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
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                          isServiceActive
                            ? "text-[#368BD0] bg-[#EAF4FC]"
                            : "text-[#10233E] hover:text-[#368BD0] hover:bg-[#F5F7FA]"
                        }`}
                      >
                        Services
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            servicesOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {servicesOpen && (
                        <div className="absolute left-0 top-full pt-2 w-80 z-50">
                          <div className="bg-white rounded-xl border border-slate-200 shadow-xl p-2">
                            {serviceItems.map((item) => {
                              const Icon = item.icon;
                              const active = pathname === item.href;
                              return (
                                <Link
                                  key={item.href}
                                  href={item.href}
                                  className={`flex items-start gap-3 p-3 rounded-lg transition-colors ${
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
                                className="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold text-[#368BD0] hover:bg-[#EAF4FC]/60 transition-colors"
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
                    className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                      active
                        ? "text-[#368BD0] bg-[#EAF4FC]"
                        : "text-[#10233E] hover:text-[#368BD0] hover:bg-[#F5F7FA]"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            {/* Primary CTA & Mobile Toggle */}
            <div className="flex items-center gap-3">
              <Link
                href="/contact"
                className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#10233E] hover:bg-[#1A3358] text-white text-sm font-semibold transition-all shadow-sm"
              >
                Discuss Your Project
                <ArrowRight className="w-4 h-4 text-[#368BD0]" />
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-[#10233E] hover:bg-[#F5F7FA] transition-colors"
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
            className="fixed inset-0 bg-[#10233E]/40 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-white shadow-2xl flex flex-col">
            <div className="flex items-center justify-between px-5 h-18 border-b border-slate-100">
              <TeamzLogo variant="dark" size="sm" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="w-9 h-9 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5 space-y-1">
              <Link
                href="/"
                className={`block px-3 py-2.5 rounded-lg text-base font-medium ${
                  pathname === "/" ? "bg-[#EAF4FC] text-[#368BD0]" : "text-[#10233E]"
                }`}
              >
                Home
              </Link>

              <div>
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-base font-medium text-[#10233E]"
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
                className={`block px-3 py-2.5 rounded-lg text-base font-medium ${
                  pathname === "/industries" ? "bg-[#EAF4FC] text-[#368BD0]" : "text-[#10233E]"
                }`}
              >
                Industries
              </Link>
              <Link
                href="/our-work"
                className={`block px-3 py-2.5 rounded-lg text-base font-medium ${
                  pathname === "/our-work" ? "bg-[#EAF4FC] text-[#368BD0]" : "text-[#10233E]"
                }`}
              >
                Our Work
              </Link>
              <Link
                href="/about"
                className={`block px-3 py-2.5 rounded-lg text-base font-medium ${
                  pathname === "/about" ? "bg-[#EAF4FC] text-[#368BD0]" : "text-[#10233E]"
                }`}
              >
                About
              </Link>
              <Link
                href="/contact"
                className={`block px-3 py-2.5 rounded-lg text-base font-medium ${
                  pathname === "/contact" ? "bg-[#EAF4FC] text-[#368BD0]" : "text-[#10233E]"
                }`}
              >
                Contact
              </Link>
            </div>

            <div className="p-5 border-t border-slate-100 bg-[#F5F7FA]">
              <Link
                href="/contact"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#10233E] text-white text-sm font-semibold"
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
