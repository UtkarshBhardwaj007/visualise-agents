"use client";

import Link from "next/link";
import {
  agents,
  DIVISIONS,
  SDLC_PHASES,
  DIVISION_COLORS,
  getStats,
  getAgentsByDivision,
} from "@/lib/agents-data";

const views = [
  {
    href: "/pipeline",
    title: "SDLC Pipeline Board",
    description:
      "Explore agents across 7 SDLC swim lanes from Discovery to Operate. Search, filter by division, and find recommended agents for any use case.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
      </svg>
    ),
    gradient: "from-blue-500/20 to-indigo-500/20",
    borderColor: "border-blue-500/20 hover:border-blue-500/40",
  },
  {
    href: "/graph",
    title: "Force-Directed Graph",
    description:
      "Interactive network visualization showing agent relationships. Nodes colored by division, edges reveal how agents coordinate.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
      </svg>
    ),
    gradient: "from-purple-500/20 to-pink-500/20",
    borderColor: "border-purple-500/20 hover:border-purple-500/40",
  },
  {
    href: "/dashboard",
    title: "Searchable Dashboard",
    description:
      "Full-featured dashboard with powerful filtering by division, SDLC phase, agent type, and tools. Sort and search across all 109 agents.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12" />
      </svg>
    ),
    gradient: "from-emerald-500/20 to-cyan-500/20",
    borderColor: "border-emerald-500/20 hover:border-emerald-500/40",
  },
];

export default function HomePage() {
  const stats = getStats();

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-indigo-500/5 blur-[120px]" />
          <div className="absolute top-1/3 left-1/3 w-[400px] h-[400px] rounded-full bg-purple-500/5 blur-[100px]" />
        </div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
              <span className="text-xs text-indigo-400 font-medium">
                {stats.totalAgents} agents across {stats.divisions} divisions
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-4">
              Agent{" "}
              <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Observatory
              </span>
            </h1>

            <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed">
              Interactive visualization of {stats.totalAgents} Claude Code agents
              organized across {stats.phases} SDLC phases, {stats.divisions}{" "}
              divisions, and {stats.relationships} relationships.
            </p>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto mb-16">
              {[
                { label: "Total Agents", value: stats.totalAgents, color: "text-indigo-400" },
                { label: "Divisions", value: stats.divisions, color: "text-purple-400" },
                { label: "SDLC Phases", value: stats.phases, color: "text-pink-400" },
                { label: "Relationships", value: stats.relationships, color: "text-cyan-400" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]"
                >
                  <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
                  <div className="text-[11px] text-gray-500 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* View Cards */}
          <div className="grid sm:grid-cols-3 gap-4">
            {views.map((view) => (
              <Link
                key={view.href}
                href={view.href}
                className={`group relative p-5 rounded-2xl border bg-gradient-to-b ${view.gradient} ${view.borderColor} transition-all duration-300 hover:scale-[1.02]`}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="text-white/80 group-hover:text-white transition-colors">
                    {view.icon}
                  </div>
                  <h2 className="font-semibold text-white">{view.title}</h2>
                </div>
                <p className="text-sm text-gray-400 leading-relaxed">
                  {view.description}
                </p>
                <div className="mt-4 flex items-center gap-1 text-sm font-medium text-indigo-400 group-hover:gap-2 transition-all">
                  Explore
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Division Overview */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <h2 className="text-lg font-semibold text-white mb-4">Agents by Division</h2>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {DIVISIONS.map((div) => {
            const count = getAgentsByDivision(div).length;
            return (
              <div
                key={div}
                className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.05] transition-colors"
              >
                <div className="flex items-center gap-2 mb-1">
                  <div
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: DIVISION_COLORS[div] }}
                  />
                  <span className="text-sm font-medium text-white">{div}</span>
                </div>
                <span className="text-xs text-gray-500">{count} agents</span>
              </div>
            );
          })}
        </div>

        {/* SDLC Phases Summary */}
        <h2 className="text-lg font-semibold text-white mt-10 mb-4">SDLC Phase Coverage</h2>
        <div className="flex flex-wrap gap-2">
          {SDLC_PHASES.map((phase) => {
            const count = agents.filter((a) => a.phases.includes(phase)).length;
            return (
              <div
                key={phase}
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/[0.03] border border-white/[0.06]"
              >
                <span className="text-sm text-gray-300">{phase}</span>
                <span className="text-xs px-1.5 py-0.5 rounded bg-white/5 text-gray-500">
                  {count}
                </span>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
