"use client";

import { useState, useMemo } from "react";
import {
  agents,
  DIVISIONS,
  SDLC_PHASES,
  Division,
  SDLCPhase,
  DIVISION_COLORS,
  PHASE_COLORS,
  searchAgents,
  getAgentConnections,
  Agent,
} from "@/lib/agents-data";
import { AgentCard } from "@/components/AgentCard";
import { AgentModal } from "@/components/AgentModal";
import { SearchBar } from "@/components/SearchBar";

type SortOption = "name" | "division" | "connections";
type TypeFilter = "all" | "standalone" | "parent";

export default function DashboardPage() {
  const [search, setSearch] = useState("");
  const [divisionFilter, setDivisionFilter] = useState<Division | "all">("all");
  const [phaseFilter, setPhaseFilter] = useState<SDLCPhase | "all">("all");
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("all");
  const [sortBy, setSortBy] = useState<SortOption>("name");
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [showFilters, setShowFilters] = useState(true);

  const filtered = useMemo(() => {
    let result = search ? searchAgents(search) : [...agents];

    if (divisionFilter !== "all") {
      result = result.filter((a) => a.division === divisionFilter);
    }
    if (phaseFilter !== "all") {
      result = result.filter((a) => a.phases.includes(phaseFilter));
    }
    if (typeFilter !== "all") {
      if (typeFilter === "parent") {
        result = result.filter((a) => a.type === "parent");
      } else {
        result = result.filter((a) => a.type === "standalone");
      }
    }

    // Sort
    result.sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.name.localeCompare(b.name);
        case "division":
          return a.division.localeCompare(b.division) || a.name.localeCompare(b.name);
        case "connections":
          return (
            getAgentConnections(b.id).length - getAgentConnections(a.id).length
          );
        default:
          return 0;
      }
    });

    return result;
  }, [search, divisionFilter, phaseFilter, typeFilter, sortBy]);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="border-b border-white/5 bg-[#0a0a0f]/80 backdrop-blur-sm sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex gap-3 items-center">
            <div className="flex-1">
              <SearchBar
                value={search}
                onChange={setSearch}
                placeholder="Search agents by name, description, tools, use cases..."
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`px-3 py-2.5 rounded-xl border text-sm transition-all ${
                showFilters
                  ? "bg-indigo-500/15 border-indigo-500/30 text-indigo-400"
                  : "bg-white/[0.03] border-white/[0.06] text-gray-500"
              }`}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex gap-6">
          {/* Sidebar Filters */}
          {showFilters && (
            <aside className="w-56 shrink-0 hidden lg:block animate-fade-in">
              <div className="sticky top-36 space-y-6">
                {/* Division Filter */}
                <div>
                  <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                    Division
                  </h3>
                  <div className="space-y-1">
                    <button
                      onClick={() => setDivisionFilter("all")}
                      className={`w-full text-left text-sm px-2.5 py-1.5 rounded-lg transition-all ${
                        divisionFilter === "all"
                          ? "bg-indigo-500/15 text-indigo-400"
                          : "text-gray-500 hover:text-gray-300 hover:bg-white/5"
                      }`}
                    >
                      All Divisions
                    </button>
                    {DIVISIONS.map((div) => (
                      <button
                        key={div}
                        onClick={() =>
                          setDivisionFilter(divisionFilter === div ? "all" : div)
                        }
                        className={`w-full text-left text-sm px-2.5 py-1.5 rounded-lg transition-all flex items-center gap-2 ${
                          divisionFilter === div
                            ? "bg-white/10 text-white"
                            : "text-gray-500 hover:text-gray-300 hover:bg-white/5"
                        }`}
                      >
                        <div
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: DIVISION_COLORS[div] }}
                        />
                        {div}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Phase Filter */}
                <div>
                  <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                    SDLC Phase
                  </h3>
                  <div className="space-y-1">
                    <button
                      onClick={() => setPhaseFilter("all")}
                      className={`w-full text-left text-sm px-2.5 py-1.5 rounded-lg transition-all ${
                        phaseFilter === "all"
                          ? "bg-indigo-500/15 text-indigo-400"
                          : "text-gray-500 hover:text-gray-300 hover:bg-white/5"
                      }`}
                    >
                      All Phases
                    </button>
                    {SDLC_PHASES.map((phase) => (
                      <button
                        key={phase}
                        onClick={() =>
                          setPhaseFilter(phaseFilter === phase ? "all" : phase)
                        }
                        className={`w-full text-left text-sm px-2.5 py-1.5 rounded-lg transition-all flex items-center gap-2 ${
                          phaseFilter === phase
                            ? "bg-white/10 text-white"
                            : "text-gray-500 hover:text-gray-300 hover:bg-white/5"
                        }`}
                      >
                        <div
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: PHASE_COLORS[phase] }}
                        />
                        {phase}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Type Filter */}
                <div>
                  <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                    Agent Type
                  </h3>
                  <div className="space-y-1">
                    {(["all", "standalone", "parent"] as TypeFilter[]).map((type) => (
                      <button
                        key={type}
                        onClick={() => setTypeFilter(type)}
                        className={`w-full text-left text-sm px-2.5 py-1.5 rounded-lg transition-all capitalize ${
                          typeFilter === type
                            ? "bg-indigo-500/15 text-indigo-400"
                            : "text-gray-500 hover:text-gray-300 hover:bg-white/5"
                        }`}
                      >
                        {type === "all" ? "All Types" : type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Sort */}
                <div>
                  <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                    Sort By
                  </h3>
                  <div className="space-y-1">
                    {(
                      [
                        { key: "name", label: "Name" },
                        { key: "division", label: "Division" },
                        { key: "connections", label: "Connections" },
                      ] as { key: SortOption; label: string }[]
                    ).map((opt) => (
                      <button
                        key={opt.key}
                        onClick={() => setSortBy(opt.key)}
                        className={`w-full text-left text-sm px-2.5 py-1.5 rounded-lg transition-all ${
                          sortBy === opt.key
                            ? "bg-indigo-500/15 text-indigo-400"
                            : "text-gray-500 hover:text-gray-300 hover:bg-white/5"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </aside>
          )}

          {/* Main Grid */}
          <div className="flex-1">
            {/* Mobile filters */}
            <div className="lg:hidden flex flex-wrap gap-2 mb-4">
              <select
                value={divisionFilter}
                onChange={(e) => setDivisionFilter(e.target.value as Division | "all")}
                className="text-xs px-2 py-1.5 rounded-lg bg-white/5 border border-white/10 text-gray-300"
              >
                <option value="all">All Divisions</option>
                {DIVISIONS.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
              <select
                value={phaseFilter}
                onChange={(e) => setPhaseFilter(e.target.value as SDLCPhase | "all")}
                className="text-xs px-2 py-1.5 rounded-lg bg-white/5 border border-white/10 text-gray-300"
              >
                <option value="all">All Phases</option>
                {SDLC_PHASES.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="text-xs px-2 py-1.5 rounded-lg bg-white/5 border border-white/10 text-gray-300"
              >
                <option value="name">Sort: Name</option>
                <option value="division">Sort: Division</option>
                <option value="connections">Sort: Connections</option>
              </select>
            </div>

            {/* Results count */}
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-gray-500">
                {filtered.length} agent{filtered.length !== 1 ? "s" : ""}
                {search && ` matching "${search}"`}
              </p>
              {(divisionFilter !== "all" || phaseFilter !== "all" || typeFilter !== "all") && (
                <button
                  onClick={() => {
                    setDivisionFilter("all");
                    setPhaseFilter("all");
                    setTypeFilter("all");
                  }}
                  className="text-xs text-indigo-400 hover:text-indigo-300"
                >
                  Clear filters
                </button>
              )}
            </div>

            {/* Grid */}
            {filtered.length === 0 ? (
              <div className="text-center py-16 text-gray-600">
                <p className="text-sm">No agents match your filters.</p>
                <button
                  onClick={() => {
                    setSearch("");
                    setDivisionFilter("all");
                    setPhaseFilter("all");
                    setTypeFilter("all");
                  }}
                  className="text-xs text-indigo-400 mt-2"
                >
                  Reset all filters
                </button>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3">
                {filtered.map((agent, i) => (
                  <div
                    key={agent.id}
                    className="animate-fade-in"
                    style={{ animationDelay: `${Math.min(i * 20, 300)}ms` }}
                  >
                    <AgentCard
                      agent={agent}
                      onClick={() => setSelectedAgent(agent)}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Agent Modal */}
      {selectedAgent && (
        <AgentModal
          agent={selectedAgent}
          onClose={() => setSelectedAgent(null)}
          onNavigate={(id) => {
            const agent = agents.find((a) => a.id === id);
            if (agent) setSelectedAgent(agent);
          }}
        />
      )}
    </div>
  );
}
