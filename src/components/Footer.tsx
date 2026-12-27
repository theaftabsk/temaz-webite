"use client";

import React from "react";
import Link from "next/link";
import { Mail, MessageCircle, ArrowUpRight } from "lucide-react";
import TeamzLogo from "@/components/TeamzLogo";

export default function Footer() {
  const year = new Date().getFullYear();

  const serviceLinks = [
    { name: "Custom Software Development", href: "/services/custom-software-development" },
    { name: "UI/UX Design", href: "/services/ui-ux-design" },
    { name: "App Development", href: "/services/app-development" },
  ];

  const companyLinks = [
    { name: "Home", href: "/" },
    { name: "Industries", href: "/industries" },
    { name: "Our Work", href: "/our-work" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <footer className="bg-[#10233E] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-block">
              <TeamzLogo variant="light" size="md" />
            </Link>
            <p className="text-sm font-semibold text-[#EAF4FC]">
              Ideas to Digital Reality.
            </p>
            <p className="text-sm text-slate-300 leading-relaxed max-w-xs">
              We Understand. We Design. We Develop. Converting business requirements into custom software, intuitive digital experiences, and mobile applications.
            </p>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4">
              Services
            </h4>
            <ul className="space-y-3">
              {serviceLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-slate-300 hover:text-white transition-colors inline-flex items-center gap-1"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4">
              Company
            </h4>
            <ul className="space-y-3">
              {companyLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-slate-300 hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4">
              Get in Touch
            </h4>
            <div className="space-y-3">
              <a
                href="mailto:info@teamz.in"
                className="flex items-center gap-3 px-3.5 py-2.5 rounded-lg bg-white/5 border border-white/10 hover:border-[#368BD0]/60 text-sm text-slate-200 hover:text-white transition-all"
              >
                <Mail className="w-4 h-4 text-[#368BD0] shrink-0" />
                <span>info@teamz.in</span>
              </a>
              <a
                href="https://wa.me/918810418647"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 px-3.5 py-2.5 rounded-lg bg-white/5 border border-white/10 hover:border-[#368BD0]/60 text-sm text-slate-200 hover:text-white transition-all"
              >
                <MessageCircle className="w-4 h-4 text-[#368BD0] shrink-0" />
                <span>+91 88104 18647</span>
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#368BD0] hover:text-white transition-colors pt-1"
              >
                Discuss Your Project
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-[#0A172A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {year} TEAMZ. All rights reserved. Digital Product Development.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms and Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
