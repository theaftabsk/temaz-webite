"use client";

import React, { useState } from "react";
import {
  Monitor,
  Layers,
  Smartphone,
  LayoutDashboard,
  ClipboardList,
  BarChart3,
  Settings,
  CheckCircle2,
  Clock,
  ArrowRight,
  Home,
  Bell,
  User,
  Search,
} from "lucide-react";
import TeamzLogo from "@/components/TeamzLogo";

type DemoTab = "software" | "uiux" | "mobile";
type SoftwareNav = "overview" | "workflows" | "reports";
type UiUxStage = "wireframe" | "prototype" | "interface";
type MobileTab = "home" | "tasks" | "alerts";

export default function ProductExperienceShowcase() {
  const [activeTab, setActiveTab] = useState<DemoTab>("software");
  const [softwareNav, setSoftwareNav] = useState<SoftwareNav>("overview");
  const [uiuxStage, setUiuxStage] = useState<UiUxStage>("interface");
  const [mobileTab, setMobileTab] = useState<MobileTab>("home");

  const tabs: { id: DemoTab; label: string; icon: React.ElementType; subtitle: string }[] = [
    {
      id: "software",
      label: "Business Software Demonstration",
      icon: Monitor,
      subtitle: "Operations dashboard with menus, data views & workflow screens",
    },
    {
      id: "uiux",
      label: "UI/UX Demonstration",
      icon: Layers,
      subtitle: "From wireframes and prototypes to finished product interfaces",
    },
    {
      id: "mobile",
      label: "Mobile App Demonstration",
      icon: Smartphone,
      subtitle: "Interactive multi-screen mobile navigation and user flows",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Tab Switcher */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`text-left p-4 rounded-xl border transition-all ${
                isActive
                  ? "bg-[#10233E] text-white border-[#10233E] shadow-lg"
                  : "bg-white text-[#10233E] border-slate-200 hover:border-[#368BD0]/50"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                    isActive
                      ? "bg-[#368BD0] text-white"
                      : "bg-[#EAF4FC] text-[#368BD0]"
                  }`}
                >
                  <Icon className="w-4.5 h-4.5" />
                </div>
                <span className="text-sm font-bold">{tab.label}</span>
              </div>
              <p
                className={`text-xs mt-2 leading-relaxed ${
                  isActive ? "text-slate-300" : "text-slate-500"
                }`}
              >
                {tab.subtitle}
              </p>
            </button>
          );
        })}
      </div>

      {/* Interactive Stage */}
      <div className="rounded-2xl bg-white border border-slate-200 mockup-shadow overflow-hidden">
        {/* Top Bar with Concept Label */}
        <div className="px-5 py-3 bg-[#F5F7FA] border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#EAF4FC] text-[#368BD0] border border-[#368BD0]/25">
              Concept Demonstration
            </span>
            <span className="text-xs text-slate-500">
              Interactive preview — click controls inside the screen to explore
            </span>
          </div>
          <TeamzLogo variant="dark" size="xs" />
        </div>

        {/* 1. BUSINESS SOFTWARE DEMONSTRATION */}
        {activeTab === "software" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[420px]">
            {/* Interactive Sidebar */}
            <div className="lg:col-span-3 bg-[#10233E] text-white p-5 flex flex-col justify-between">
              <div>
                <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold mb-3">
                  Workspace Menu
                </div>
                <div className="space-y-1.5">
                  {[
                    { id: "overview" as SoftwareNav, label: "Operations Overview", icon: LayoutDashboard },
                    { id: "workflows" as SoftwareNav, label: "Order & Task Queue", icon: ClipboardList },
                    { id: "reports" as SoftwareNav, label: "Performance Views", icon: BarChart3 },
                  ].map((item) => {
                    const Icon = item.icon;
                    const active = softwareNav === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSoftwareNav(item.id)}
                        className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                          active
                            ? "bg-[#368BD0] text-white"
                            : "text-slate-300 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-2.5 text-xs text-slate-300">
                <Settings className="w-4 h-4 text-[#368BD0]" />
                <span>Role-based permissions enabled</span>
              </div>
            </div>

            {/* Interactive Main Screen */}
            <div className="lg:col-span-9 p-6 bg-white">
              {softwareNav === "overview" && (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h4 className="text-lg font-bold text-[#10233E]">
                        Operations Overview
                      </h4>
                      <p className="text-xs text-slate-500">
                        Centralized visibility across departments, approvals, and deliverables
                      </p>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#F5F7FA] border border-slate-200 text-xs text-slate-500">
                      <Search className="w-3.5 h-3.5" />
                      Search records...
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                      { label: "Open Requests", val: "18" },
                      { label: "In Production", val: "12" },
                      { label: "Pending Sign-off", val: "05" },
                      { label: "Completed", val: "94" },
                    ].map((card) => (
                      <div
                        key={card.label}
                        className="p-3.5 rounded-xl bg-[#F5F7FA] border border-slate-200"
                      >
                        <div className="text-xs text-slate-500">{card.label}</div>
                        <div className="text-2xl font-bold text-[#10233E] mt-1">
                          {card.val}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Bar chart visual */}
                  <div className="p-4 rounded-xl border border-slate-200 bg-white">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-bold text-[#10233E]">
                        Weekly Workflow Throughput (Concept Data)
                      </span>
                      <span className="text-[11px] text-[#368BD0] font-semibold">
                        Mon – Sat
                      </span>
                    </div>
                    <div className="grid grid-cols-6 gap-3 items-end h-32 pt-2">
                      {[
                        { day: "Mon", h: "55%" },
                        { day: "Tue", h: "72%" },
                        { day: "Wed", h: "64%" },
                        { day: "Thu", h: "88%" },
                        { day: "Fri", h: "94%" },
                        { day: "Sat", h: "48%" },
                      ].map((bar) => (
                        <div key={bar.day} className="flex flex-col items-center h-full justify-end gap-1.5">
                          <div
                            className="w-full max-w-[38px] rounded-t-md bg-[#368BD0]/85 hover:bg-[#10233E] transition-colors"
                            style={{ height: bar.h }}
                          />
                          <span className="text-[11px] text-slate-500 font-medium">
                            {bar.day}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {softwareNav === "workflows" && (
                <div className="space-y-4">
                  <div>
                    <h4 className="text-lg font-bold text-[#10233E]">
                      Order &amp; Task Queue
                    </h4>
                    <p className="text-xs text-slate-500">
                      Structured workflow steps replacing manual spreadsheet tracking
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 overflow-hidden">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead className="bg-[#F5F7FA] text-slate-500 border-b border-slate-200">
                        <tr>
                          <th className="py-2.5 px-4 font-semibold">Reference</th>
                          <th className="py-2.5 px-4 font-semibold">Process</th>
                          <th className="py-2.5 px-4 font-semibold">Owner</th>
                          <th className="py-2.5 px-4 font-semibold">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {[
                          { ref: "WF-104", proc: "Client Portal Access Setup", owner: "Operations", status: "Completed", ok: true },
                          { ref: "WF-105", proc: "Supplier Invoice Verification", owner: "Finance", status: "In Review", ok: false },
                          { ref: "WF-106", proc: "Warehouse Dispatch Batch #12", owner: "Logistics", status: "Active", ok: true },
                          { ref: "WF-107", proc: "Employee Onboarding Checklist", owner: "HR Team", status: "In Review", ok: false },
                        ].map((row) => (
                          <tr key={row.ref} className="hover:bg-[#F5F7FA]/60">
                            <td className="py-3 px-4 font-semibold text-[#10233E]">{row.ref}</td>
                            <td className="py-3 px-4 text-slate-700">{row.proc}</td>
                            <td className="py-3 px-4 text-slate-500">{row.owner}</td>
                            <td className="py-3 px-4">
                              <span
                                className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                                  row.ok
                                    ? "bg-[#EAF4FC] text-[#368BD0]"
                                    : "bg-slate-100 text-slate-600"
                                }`}
                              >
                                {row.ok ? (
                                  <CheckCircle2 className="w-3 h-3" />
                                ) : (
                                  <Clock className="w-3 h-3" />
                                )}
                                {row.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {softwareNav === "reports" && (
                <div className="space-y-4">
                  <div>
                    <h4 className="text-lg font-bold text-[#10233E]">
                      Performance &amp; Operations Views
                    </h4>
                    <p className="text-xs text-slate-500">
                      Clear department summaries without manual data compilation
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { title: "Department Turnaround", desc: "Track cycle times across teams and identify bottlenecks early." },
                      { title: "Approval Audit Trail", desc: "Every action logged with timestamp and responsible role." },
                      { title: "Resource Allocation", desc: "See active workload distribution across teams in one view." },
                      { title: "Exportable Summaries", desc: "Generate structured reports in a single click." },
                    ].map((item) => (
                      <div
                        key={item.title}
                        className="p-4 rounded-xl bg-[#F5F7FA] border border-slate-200"
                      >
                        <div className="text-sm font-bold text-[#10233E]">{item.title}</div>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* 2. UI/UX DEMONSTRATION */}
        {activeTab === "uiux" && (
          <div className="p-6 lg:p-8 bg-white">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <h4 className="text-lg font-bold text-[#10233E]">
                  UI/UX Design Progression
                </h4>
                <p className="text-xs text-slate-500">
                  Switch stages to see how structure evolves into a finished digital product
                </p>
              </div>
              <div className="inline-flex p-1 rounded-lg bg-[#F5F7FA] border border-slate-200">
                {[
                  { id: "wireframe" as UiUxStage, label: "01 Wireframe" },
                  { id: "prototype" as UiUxStage, label: "02 Prototype" },
                  { id: "interface" as UiUxStage, label: "03 Finished UI" },
                ].map((stage) => (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setUiuxStage(stage.id)}
                    className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                      uiuxStage === stage.id
                        ? "bg-[#10233E] text-white"
                        : "text-slate-600 hover:text-[#10233E]"
                    }`}
                  >
                    {stage.label}
                  </button>
                ))}
              </div>
            </div>

            {uiuxStage === "wireframe" && (
              <div className="rounded-xl border-2 border-dashed border-slate-300 bg-[#F5F7FA] p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="h-5 w-36 rounded bg-slate-300" />
                  <div className="flex gap-2">
                    <div className="h-5 w-16 rounded bg-slate-300" />
                    <div className="h-5 w-20 rounded bg-slate-400" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                  <div className="md:col-span-2 p-4 rounded-lg border border-dashed border-slate-300 bg-white space-y-3">
                    <div className="h-4 w-48 rounded bg-slate-300" />
                    <div className="h-3 w-full rounded bg-slate-200" />
                    <div className="h-3 w-4/5 rounded bg-slate-200" />
                    <div className="h-24 w-full rounded bg-slate-100 border border-slate-200 flex items-center justify-center text-xs text-slate-400 font-medium">
                      Primary Content &amp; User Flow Block
                    </div>
                  </div>
                  <div className="p-4 rounded-lg border border-dashed border-slate-300 bg-white space-y-3">
                    <div className="h-4 w-28 rounded bg-slate-300" />
                    <div className="h-10 w-full rounded bg-slate-200" />
                    <div className="h-10 w-full rounded bg-slate-200" />
                    <div className="h-8 w-full rounded bg-slate-400" />
                  </div>
                </div>
              </div>
            )}

            {uiuxStage === "prototype" && (
              <div className="rounded-xl border border-[#368BD0]/40 bg-[#EAF4FC]/40 p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#10233E]">
                    Interactive Flow Mapping — Booking &amp; Onboarding
                  </span>
                  <span className="text-[11px] font-semibold text-[#368BD0]">
                    Clickable State Connections
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                  {[
                    { step: "Screen A", title: "Select Service", note: "User chooses requirement category" },
                    { step: "Screen B", title: "Configure Scope", note: "Dynamic options based on selection" },
                    { step: "Screen C", title: "Confirm Request", note: "Clear summary & instant confirmation" },
                  ].map((screen, idx) => (
                    <div key={screen.step} className="relative bg-white p-4 rounded-xl border border-[#368BD0]/30 shadow-sm">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[#368BD0]">
                        {screen.step}
                      </div>
                      <div className="text-sm font-bold text-[#10233E] mt-1">{screen.title}</div>
                      <p className="text-xs text-slate-500 mt-1">{screen.note}</p>
                      {idx < 2 && (
                        <div className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#368BD0] text-white items-center justify-center z-10 shadow">
                          <ArrowRight className="w-3.5 h-3.5" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {uiuxStage === "interface" && (
              <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#368BD0]">
                      Finished Product Interface
                    </span>
                    <h5 className="text-base font-bold text-[#10233E]">
                      Customer Self-Service Workspace
                    </h5>
                  </div>
                  <button
                    type="button"
                    className="px-4 py-2 rounded-lg bg-[#10233E] text-white text-xs font-semibold"
                  >
                    Create New Request
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    { title: "Clean Information Hierarchy", desc: "Key actions and statuses are immediately scannable." },
                    { title: "Consistent Design System", desc: "Unified typography, spacing, and accessible contrast." },
                    { title: "Guided User Journeys", desc: "Reduced friction across every form and workflow step." },
                  ].map((card) => (
                    <div key={card.title} className="p-4 rounded-xl bg-[#F5F7FA] border border-slate-200/80">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#368BD0] mb-2.5" />
                      <div className="text-sm font-bold text-[#10233E]">{card.title}</div>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">{card.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* 3. MOBILE APP DEMONSTRATION */}
        {activeTab === "mobile" && (
          <div className="p-6 lg:p-8 bg-[#F5F7FA] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <h4 className="text-xl font-bold text-[#10233E]">
                Mobile Experience Built Around Real Usage
              </h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                Tap the tabs inside the phone preview to explore how customer-facing and business mobile apps present tasks, updates, and notifications clearly on smaller screens.
              </p>
              <div className="space-y-2.5 pt-2">
                {[
                  "Intuitive bottom navigation for one-handed use",
                  "Clear status cards for orders, bookings, or field tasks",
                  "Real-time alerts and structured action screens",
                ].map((point) => (
                  <div key={point} className="flex items-center gap-2.5 text-sm text-[#10233E]">
                    <CheckCircle2 className="w-4 h-4 text-[#368BD0] shrink-0" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Phone Frame */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="w-[280px] rounded-[34px] bg-[#10233E] p-3 shadow-2xl border-4 border-slate-800">
                <div className="rounded-[24px] bg-white overflow-hidden flex flex-col h-[390px]">
                  {/* Phone Status & Header */}
                  <div className="px-4 pt-3 pb-2.5 bg-[#10233E] text-white flex items-center justify-between">
                    <TeamzLogo variant="light" size="xs" showWordmark={false} />
                    <span className="text-xs font-semibold">
                      {mobileTab === "home" && "Home"}
                      {mobileTab === "tasks" && "My Tasks"}
                      {mobileTab === "alerts" && "Updates"}
                    </span>
                    <User className="w-4 h-4 text-slate-300" />
                  </div>

                  {/* Phone Screen Body */}
                  <div className="flex-1 p-3.5 bg-[#F5F7FA] overflow-y-auto space-y-2.5">
                    {mobileTab === "home" && (
                      <>
                        <div className="p-3 rounded-xl bg-[#10233E] text-white">
                          <div className="text-[10px] text-[#EAF4FC]">Active Summary</div>
                          <div className="text-base font-bold mt-0.5">3 Scheduled Visits</div>
                          <div className="text-[11px] text-slate-300 mt-1">Next update at 2:30 PM</div>
                        </div>
                        <div className="p-3 rounded-xl bg-white border border-slate-200">
                          <div className="text-xs font-bold text-[#10233E]">Quick Actions</div>
                          <div className="grid grid-cols-2 gap-2 mt-2">
                            <button
                              type="button"
                              onClick={() => setMobileTab("tasks")}
                              className="p-2 rounded-lg bg-[#EAF4FC] text-[#368BD0] text-[11px] font-semibold text-left"
                            >
                              View Tasks →
                            </button>
                            <button
                              type="button"
                              onClick={() => setMobileTab("alerts")}
                              className="p-2 rounded-lg bg-slate-100 text-[#10233E] text-[11px] font-semibold text-left"
                            >
                              Check Alerts →
                            </button>
                          </div>
                        </div>
                      </>
                    )}

                    {mobileTab === "tasks" && (
                      <div className="space-y-2">
                        {[
                          { title: "Site Inspection #204", status: "In Progress" },
                          { title: "Client Sign-off Form", status: "Pending" },
                          { title: "Delivery Confirmation", status: "Completed" },
                        ].map((task) => (
                          <div
                            key={task.title}
                            className="p-3 rounded-xl bg-white border border-slate-200 flex items-center justify-between"
                          >
                            <span className="text-xs font-semibold text-[#10233E]">
                              {task.title}
                            </span>
                            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#EAF4FC] text-[#368BD0]">
                              {task.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {mobileTab === "alerts" && (
                      <div className="space-y-2">
                        {[
                          "Request #108 approved by Operations",
                          "New comment added to Project Brief",
                          "Schedule updated for tomorrow morning",
                        ].map((msg) => (
                          <div
                            key={msg}
                            className="p-3 rounded-xl bg-white border border-slate-200 text-xs text-slate-700"
                          >
                            {msg}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Phone Bottom Navigation */}
                  <div className="grid grid-cols-3 border-t border-slate-200 bg-white py-2">
                    {[
                      { id: "home" as MobileTab, label: "Home", icon: Home },
                      { id: "tasks" as MobileTab, label: "Tasks", icon: ClipboardList },
                      { id: "alerts" as MobileTab, label: "Alerts", icon: Bell },
                    ].map((nav) => {
                      const Icon = nav.icon;
                      const active = mobileTab === nav.id;
                      return (
                        <button
                          key={nav.id}
                          type="button"
                          onClick={() => setMobileTab(nav.id)}
                          className={`flex flex-col items-center gap-0.5 text-[10px] font-semibold ${
                            active ? "text-[#368BD0]" : "text-slate-400"
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                          <span>{nav.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
