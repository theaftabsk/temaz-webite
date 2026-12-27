"use client";

import React from "react";
import {
  LayoutDashboard,
  Workflow,
  Users,
  BarChart3,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  Bell,
  Smartphone,
  Globe,
} from "lucide-react";
import TeamzLogo from "@/components/TeamzLogo";

export default function HeroProductSuite() {
  return (
    <div className="relative w-full max-w-2xl mx-auto lg:mx-0">
      {/* Subtle soft blue backdrop glow */}
      <div
        className="absolute -inset-4 rounded-3xl bg-[#EAF4FC] -z-10 opacity-80"
        aria-hidden="true"
      />

      {/* Concept Label */}
      <div className="flex items-center justify-between mb-2.5 px-1">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#368BD0] bg-[#EAF4FC] border border-[#368BD0]/25 px-2.5 py-0.5 rounded-full">
          Concept Demonstration — Digital Product Suite
        </span>
      </div>

      {/* Main Desktop Software Dashboard */}
      <div className="rounded-2xl bg-white border border-slate-200 mockup-shadow overflow-hidden">
        {/* Window Top Bar */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-[#F5F7FA] border-b border-slate-200">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
            <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
            <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
          </div>
          <div className="px-3 py-0.5 rounded-md bg-white border border-slate-200 text-[11px] text-slate-500 font-medium">
            app.operations-portal.example
          </div>
          <div className="flex items-center gap-2">
            <Bell className="w-3.5 h-3.5 text-slate-400" />
            <div className="w-5 h-5 rounded-full bg-[#10233E] text-white text-[9px] font-bold flex items-center justify-center">
              TZ
            </div>
          </div>
        </div>

        {/* Dashboard Body */}
        <div className="grid grid-cols-12 min-h-[290px]">
          {/* Sidebar */}
          <div className="col-span-4 sm:col-span-3 bg-[#10233E] text-white p-3.5 flex flex-col justify-between">
            <div>
              <div className="mb-5">
                <TeamzLogo variant="light" size="xs" />
              </div>
              <div className="space-y-1">
                {[
                  { icon: LayoutDashboard, label: "Overview", active: true },
                  { icon: Workflow, label: "Workflows", active: false },
                  { icon: Users, label: "Team & Roles", active: false },
                  { icon: BarChart3, label: "Reports", active: false },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className={`flex items-center gap-2 px-2.5 py-1.5 rounded-md text-xs font-medium ${
                        item.active
                          ? "bg-[#368BD0] text-white"
                          : "text-slate-300"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="p-2.5 rounded-lg bg-white/10 border border-white/10">
              <div className="text-[10px] text-slate-300">System Status</div>
              <div className="flex items-center gap-1.5 mt-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span className="text-[11px] font-medium text-white">All Modules Active</span>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="col-span-8 sm:col-span-9 p-4 bg-white space-y-3.5">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-[#10233E]">
                  Operations Workspace
                </div>
                <div className="text-[11px] text-slate-500">
                  Unified request &amp; approval pipeline
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-md bg-[#EAF4FC] text-[#368BD0] text-[11px] font-semibold">
                + New Workflow
              </span>
            </div>

            {/* 3 Mini Metric Cards */}
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { label: "Active Tasks", value: "24", tag: "In Progress" },
                { label: "Approvals", value: "08", tag: "Pending Review" },
                { label: "Completed", value: "142", tag: "This Cycle" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="p-2.5 rounded-lg bg-[#F5F7FA] border border-slate-200/80"
                >
                  <div className="text-[10px] text-slate-500 font-medium">{stat.label}</div>
                  <div className="text-lg font-bold text-[#10233E] leading-tight mt-0.5">
                    {stat.value}
                  </div>
                  <div className="text-[9px] text-[#368BD0] font-semibold mt-0.5">
                    {stat.tag}
                  </div>
                </div>
              ))}
            </div>

            {/* Workflow Table */}
            <div className="rounded-lg border border-slate-200 overflow-hidden">
              <div className="px-3 py-1.5 bg-[#F5F7FA] border-b border-slate-200 text-[10px] font-semibold text-slate-500 uppercase tracking-wider flex justify-between">
                <span>Workflow Item</span>
                <span>Stage</span>
              </div>
              <div className="divide-y divide-slate-100">
                {[
                  { name: "Vendor Onboarding Portal", stage: "Approved", done: true },
                  { name: "Inventory Sync Rule", stage: "In Review", done: false },
                  { name: "Customer Ticket Routing", stage: "Active", done: true },
                ].map((row) => (
                  <div
                    key={row.name}
                    className="px-3 py-2 flex items-center justify-between text-xs"
                  >
                    <span className="font-medium text-[#10233E] truncate pr-2">
                      {row.name}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold shrink-0 ${
                        row.done
                          ? "bg-[#EAF4FC] text-[#368BD0]"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {row.done ? (
                        <CheckCircle2 className="w-2.5 h-2.5" />
                      ) : (
                        <Clock className="w-2.5 h-2.5" />
                      )}
                      {row.stage}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Mobile App + Web Interface Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-3.5">
        {/* Mobile App Mockup Card */}
        <div className="rounded-xl bg-white border border-slate-200 p-3.5 shadow-md flex items-center gap-3.5">
          <div className="w-12 h-20 rounded-xl bg-[#10233E] p-1.5 flex flex-col justify-between shrink-0 border border-slate-700">
            <div className="w-5 h-1 rounded-full bg-slate-600 mx-auto" />
            <div className="space-y-1">
              <div className="h-2 rounded bg-[#368BD0]" />
              <div className="h-1.5 rounded bg-white/25 w-4/5" />
              <div className="h-1.5 rounded bg-white/15 w-3/5" />
            </div>
            <div className="flex justify-around pt-1 border-t border-white/10">
              <span className="w-1.5 h-1.5 rounded-full bg-[#368BD0]" />
              <span className="w-1.5 h-1.5 rounded-full bg-white/30" />
              <span className="w-1.5 h-1.5 rounded-full bg-white/30" />
            </div>
          </div>
          <div className="min-w-0">
            <div className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#368BD0] uppercase tracking-wider">
              <Smartphone className="w-3 h-3" /> Mobile App
            </div>
            <div className="text-sm font-bold text-[#10233E] mt-0.5">
              Field &amp; Customer Companion
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Real-time status updates, approvals, and notifications.
            </p>
          </div>
        </div>

        {/* Web Application Interface Card */}
        <div className="rounded-xl bg-white border border-slate-200 p-3.5 shadow-md flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#368BD0] uppercase tracking-wider">
              <Globe className="w-3 h-3" /> Web Interface
            </div>
            <div className="text-sm font-bold text-[#10233E] mt-0.5">
              Self-Service Client Portal
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Structured requests, document sharing, and progress tracking.
            </p>
          </div>
          <div className="w-9 h-9 rounded-lg bg-[#EAF4FC] text-[#368BD0] flex items-center justify-center shrink-0">
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </div>
      </div>
    </div>
  );
}
