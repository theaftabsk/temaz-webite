"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { ourWorkConcepts, type ConceptWorkItem } from "@/data/siteContent";

const categories = ["All", "Software", "UI/UX", "Mobile Apps", "Web Applications"] as const;
type FilterCategory = (typeof categories)[number];

export default function OurWorkFilter() {
  const [selected, setSelected] = useState<FilterCategory>("All");

  const filtered: ConceptWorkItem[] =
    selected === "All"
      ? ourWorkConcepts
      : ourWorkConcepts.filter((item) => item.category === selected);

  return (
    <div className="space-y-10">
      {/* Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        {categories.map((cat) => {
          const active = selected === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelected(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                active
                  ? "bg-[#10233E] text-white"
                  : "bg-white text-[#10233E] border border-slate-200 hover:border-[#368BD0]/50"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filtered.map((work) => (
          <div
            key={work.id}
            className="bg-white rounded-2xl border border-slate-200 p-7 space-y-5 shadow-xs"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#10233E] text-white">
                {work.category}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#EAF4FC] text-[#368BD0] border border-[#368BD0]/25">
                Concept Demonstration
              </span>
            </div>

            <div>
              <h3 className="text-xl font-bold text-[#10233E]">{work.title}</h3>
              <p className="text-xs font-medium text-[#368BD0] mt-1">{work.product}</p>
            </div>

            <div className="space-y-3 text-sm bg-[#F5F7FA] p-4 rounded-xl border border-slate-200/80">
              <div>
                <span className="font-semibold text-[#10233E]">Business Requirement: </span>
                <span className="text-slate-600">{work.requirement}</span>
              </div>
              <div>
                <span className="font-semibold text-[#10233E]">Challenge: </span>
                <span className="text-slate-600">{work.challenge}</span>
              </div>
              <div>
                <span className="font-semibold text-[#10233E]">Solution: </span>
                <span className="text-slate-600">{work.solution}</span>
              </div>
            </div>

            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                Key Features
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {work.features.map((feat) => (
                  <div key={feat} className="flex items-center gap-2 text-xs text-[#10233E]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#368BD0] shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
