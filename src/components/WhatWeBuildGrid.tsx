"use client";

import React from "react";
import { CheckCircle2, Clock, Users, BarChart2, Layers, Smartphone, Globe, Workflow } from "lucide-react";
import { whatWeBuildItems } from "@/data/siteContent";

function MiniPreview({ type }: { type: string }) {
  switch (type) {
    case "dashboard":
      return (
        <div className="space-y-2">
          <div className="grid grid-cols-3 gap-1.5">
            <div className="p-1.5 rounded bg-white border border-slate-200">
              <div className="text-[9px] text-slate-400">Orders</div>
              <div className="text-xs font-bold text-[#10233E]">128</div>
            </div>
            <div className="p-1.5 rounded bg-white border border-slate-200">
              <div className="text-[9px] text-slate-400">Active</div>
              <div className="text-xs font-bold text-[#368BD0]">34</div>
            </div>
            <div className="p-1.5 rounded bg-[#10233E] text-white">
              <div className="text-[9px] text-slate-300">Done</div>
              <div className="text-xs font-bold">94%</div>
            </div>
          </div>
          <div className="h-7 rounded bg-white border border-slate-200 px-2 flex items-center justify-between">
            <span className="text-[10px] font-medium text-[#10233E]">Operations Queue</span>
            <span className="text-[9px] font-semibold text-[#368BD0]">Live</span>
          </div>
        </div>
      );

    case "portal":
      return (
        <div className="space-y-1.5">
          {[
            { label: "Onboarding Form", ok: true },
            { label: "Document Review", ok: false },
          ].map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between px-2 py-1.5 rounded bg-white border border-slate-200 text-[10px]"
            >
              <span className="font-medium text-[#10233E]">{row.label}</span>
              {row.ok ? (
                <CheckCircle2 className="w-3 h-3 text-[#368BD0]" />
              ) : (
                <Clock className="w-3 h-3 text-slate-400" />
              )}
            </div>
          ))}
        </div>
      );

    case "workflow":
      return (
        <div className="flex items-center justify-between gap-1.5 py-2">
          {["Request", "Review", "Approved"].map((step, i) => (
            <div key={step} className="flex-1 text-center">
              <div
                className={`py-1.5 px-1 rounded text-[9px] font-semibold border ${
                  i === 2
                    ? "bg-[#10233E] text-white border-[#10233E]"
                    : "bg-white text-[#10233E] border-slate-200"
                }`}
              >
                {step}
              </div>
            </div>
          ))}
        </div>
      );

    case "chart":
      return (
        <div className="bg-white rounded border border-slate-200 p-2">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[9px] font-semibold text-slate-500">Weekly Output</span>
            <BarChart2 className="w-3 h-3 text-[#368BD0]" />
          </div>
          <div className="flex items-end gap-1.5 h-10">
            {[45, 70, 55, 90, 75].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t bg-[#368BD0]/85"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      );

    case "web":
      return (
        <div className="bg-white rounded border border-slate-200 overflow-hidden">
          <div className="px-2 py-1 bg-slate-100 border-b border-slate-200 flex items-center gap-1">
            <Globe className="w-2.5 h-2.5 text-[#368BD0]" />
            <span className="text-[9px] text-slate-500">app.workspace</span>
          </div>
          <div className="p-2 flex items-center justify-between">
            <span className="text-[10px] font-semibold text-[#10233E]">Team Workspace</span>
            <span className="px-1.5 py-0.5 rounded bg-[#EAF4FC] text-[#368BD0] text-[9px] font-semibold">
              Active
            </span>
          </div>
        </div>
      );

    case "mobile":
      return (
        <div className="flex items-center gap-2.5 bg-white rounded border border-slate-200 p-2">
          <div className="w-8 h-12 rounded-lg bg-[#10233E] p-1 flex flex-col justify-between shrink-0">
            <div className="w-3 h-0.5 bg-slate-500 mx-auto rounded" />
            <div className="h-3 rounded bg-[#368BD0]" />
            <div className="h-1.5 rounded bg-white/25" />
          </div>
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1 text-[9px] font-bold text-[#368BD0]">
              <Smartphone className="w-2.5 h-2.5" /> iOS &amp; Android
            </div>
            <div className="text-[10px] font-semibold text-[#10233E]">
              Live Status &amp; Alerts
            </div>
          </div>
        </div>
      );

    case "employee":
      return (
        <div className="bg-white rounded border border-slate-200 p-2 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold text-[#10233E]">Team Directory</span>
            <Users className="w-3 h-3 text-[#368BD0]" />
          </div>
          <div className="flex items-center gap-1.5">
            {["OP", "UI", "DV", "QA"].map((tag) => (
              <span
                key={tag}
                className="w-6 h-6 rounded-full bg-[#EAF4FC] text-[#10233E] text-[9px] font-bold flex items-center justify-center"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      );

    default:
      return (
        <div className="bg-white rounded border border-slate-200 p-2 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold text-[#10233E]">UI Component Kit</span>
            <Layers className="w-3 h-3 text-[#368BD0]" />
          </div>
          <div className="flex gap-1.5">
            <span className="px-2 py-1 rounded bg-[#10233E] text-white text-[9px] font-semibold">
              Primary
            </span>
            <span className="px-2 py-1 rounded bg-[#EAF4FC] text-[#368BD0] text-[9px] font-semibold">
              Secondary
            </span>
          </div>
        </div>
      );
  }
}

export default function WhatWeBuildGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {whatWeBuildItems.map((item) => (
        <div
          key={item.title}
          className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between surface-card-hover"
        >
          <div>
            <div className="rounded-xl bg-[#F5F7FA] border border-slate-200/80 p-3 mb-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold text-[#368BD0] bg-[#EAF4FC] px-2 py-0.5 rounded-full">
                  {item.tag}
                </span>
                <Workflow className="w-3.5 h-3.5 text-slate-400" />
              </div>
              <MiniPreview type={item.previewType} />
            </div>

            <h3 className="text-base font-bold text-[#10233E]">{item.title}</h3>
            <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
              {item.desc}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
