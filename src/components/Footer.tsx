"use client";

import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Send, MessageCircle } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-background-custom border-t border-black/10 pt-16 sm:pt-20 pb-10 overflow-hidden">
      {/* Background glow lines */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-primary/5 filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-12 mb-14">
          
          {/* Brand Col */}
          <div className="space-y-5">
            {/* Pure Clean Logo Text Mark (No Icon) */}
            <Link href="/" className="flex items-center group">
              <span className="font-space text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950">
                TEAM<span className="text-blue-600">Z</span>
              </span>
            </Link>
            
            <p className="text-sm text-body-custom/85 leading-relaxed font-inter font-medium">
              We Don't Build Campaigns. We Build Businesses. Engineering sustainable growth through digital transformation, custom technology, and performance marketing.
            </p>
            
            <div className="flex items-center gap-3 pt-2">
              {[
                { label: "in", href: "https://linkedin.com" },
                { label: "fb", href: "https://facebook.com" },
                { label: "ig", href: "https://instagram.com" },
                { label: "yt", href: "https://youtube.com" }
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 rounded-full bg-black/5 border border-black/10 flex items-center justify-center text-xs font-bold text-heading-custom hover:bg-slate-900 hover:text-white transition-all duration-200"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-5">
            <h4 className="font-space text-base sm:text-lg font-bold text-heading-custom tracking-tight uppercase">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {[
                { name: "Home", href: "/" },
                { name: "About Us", href: "/about" },
                { name: "Services Hub", href: "/services" },
                { name: "Industries Served", href: "/industries" },
                { name: "Case Studies", href: "/case-studies" },
                { name: "Free Growth Audit", href: "/audit" },
                { name: "Contact Team", href: "/contact" }
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm font-inter text-body-custom/85 hover:text-primary font-medium hover:translate-x-1 inline-block transition-all duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Quick list */}
          <div className="space-y-5">
            <h4 className="font-space text-base sm:text-lg font-bold text-heading-custom tracking-tight uppercase">
              Services
            </h4>
            <ul className="space-y-2.5">
              {[
                "Website Development",
                "SEO & Local Search",
                "Google Search Ads",
                "Meta Conversion Campaigns",
                "Brand positioning & Logos",
                "AI Workflow Automation",
                "CRM Integration Services"
              ].map((service) => (
                <li key={service}>
                  <Link
                    href="/services"
                    className="text-sm font-inter text-body-custom/85 hover:text-primary font-medium inline-block transition-colors"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Direct Col */}
          <div className="space-y-5">
            <h4 className="font-space text-base sm:text-lg font-bold text-heading-custom tracking-tight uppercase">
              Direct Contact
            </h4>
            
            <div className="space-y-3 font-inter text-sm font-medium text-body-custom/85">
              <a
                href="mailto:growth@teamz.in"
                className="flex items-center gap-3 p-3 rounded-xl bg-black/[0.02] border border-black/5 hover:border-primary/30 hover:bg-black/[0.04] transition-all"
              >
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <span className="text-heading-custom font-semibold">growth@teamz.in</span>
              </a>

              <a
                href="https://wa.me/15550199"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 p-3 rounded-xl bg-black/[0.02] border border-black/5 hover:border-secondary/30 hover:bg-black/[0.04] transition-all"
              >
                <MessageCircle className="w-4 h-4 text-secondary shrink-0" />
                <span className="text-heading-custom font-semibold">+1 (555) 0199</span>
              </a>

              <div className="flex items-start gap-3 p-3 rounded-xl bg-black/[0.02] border border-black/5">
                <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <span className="text-xs text-body-custom/80 leading-relaxed font-medium">
                  Headquarters: Tech Tower, Level 14, Digital District
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-black/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-body-custom/75 font-inter">
          <p>© {currentYear} TEAMZ Growth Agency. All rights reserved.</p>

          <div className="flex items-center gap-6 font-semibold">
            <Link href="/privacy" className="hover:text-heading-custom transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-heading-custom transition-colors">
              Terms of Service
            </Link>
            <Link href="/security" className="hover:text-heading-custom transition-colors">
              Security
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
