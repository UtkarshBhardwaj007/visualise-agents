"use client";

import { useState, useMemo } from "react";
import {
  agents,
  SDLC_PHASES,
  DIVISIONS,
  Division,
  PHASE_COLORS,
  DIVISION_COLORS,
  searchAgents,
  findAgentsForUseCase,
  Agent,
} from "@/lib/agents-data";
import { AgentCard } from "@/components/AgentCard";
import { AgentModal } from "@/components/AgentModal";
import { SearchBar } from "@/components/SearchBar";

export default function PipelinePage() {
  const [search, setSearch] = useState("");
  const [divisionFilter, setDivisionFilter] = useState<Division | "all">("all");
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [useCaseQuery, setUseCaseQuery] = useState("");
  const [showUseCaseFinder, setShowUseCaseFinder] = useState(false);

  const filteredAgents = useMemo(() => {
    let result = agents;
    if (search) {
      result = searchAgents(search);
    }
    if (divisionFilter !== "all") {
      result = result.filter((a) => a.division === divisionFilter);
    }
    return result;
  }, [search, divisionFilter]);

  const highlightedIds = useMemo(() => {
    if (!useCaseQuery.trim()) return new Set<string>();
    return new Set(findAgentsForUseCase(useCaseQuery).map((a) => a.id));
  }, [useCaseQuery]);

  const getAgentsForPhase = (phase: string) => {
    return filteredAgents.filter((a) => a.phases.includes(phase as any));
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="border-b border-white/5 bg-[#0a0a0f]/80 backdrop-blur-sm sticky top-16 z-40">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-4">
          <div className="flex flex-col lg:flex-row gap-3">
            <div className="flex-1">
              <SearchBar
                value={search}
                onChange={setSearch}
                placeholder="Search agents by name, description, tools..."
              />
            </div>

            {/* Division filter */}
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => setDivisionFilter("all")}
                className={`text-xs px-2.5 py-1.5 rounded-lg border transition-all ${
                  divisionFilter === "all"
                    ? "bg-indigo-500/15 border-indigo-500/30 text-indigo-400"
                    : "bg-white/[0.03] border-white/[0.06] text-gray-500 hover:text-gray-300"
                }`}
              >
                All
              </button>
              {DIVISIONS.map((div) => (
                <button
                  key={div}
                  onClick={() => setDivisionFilter(divisionFilter === div ? "all" : div)}
                  className={`text-xs px-2.5 py-1.5 rounded-lg border transition-all flex items-center gap-1.5 ${
                    divisionFilter === div
                      ? "bg-white/10 border-white/20 text-white"
                      : "bg-white/[0.03] border-white/[0.06] text-gray-500 hover:text-gray-300"
                  }`}
                >
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: DIVISION_COLORS[div] }}
                  />
                  {div}
                </button>
              ))}
            </div>

            {/* Use Case Finder toggle */}
            <button
              onClick={() => setShowUseCaseFinder(!showUseCaseFinder)}
              className={`text-xs px-3 py-1.5 rounded-lg border transition-all whitespace-nowrap ${
                showUseCaseFinder
                  ? "bg-amber-500/15 border-amber-500/30 text-amber-400"
                  : "bg-white/[0.03] border-white/[0.06] text-gray-500 hover:text-gray-300"
              }`}
            >
              Use Case Finder
            </button>
          </div>

          {/* Use Case Finder */}
          {showUseCaseFinder && (
            <div className="mt-3 p-3 rounded-xl bg-amber-500/5 border border-amber-500/15 animate-fade-in">
              <label className="text-xs text-amber-400 font-medium block mb-1.5">
                Describe what you are working on to find recommended agents:
              </label>
              <input
                type="text"
                value={useCaseQuery}
                onChange={(e) => setUseCaseQuery(e.target.value)}
                placeholder='e.g. "marketing a chrome extension" or "building a React dashboard"'
                className="w-full px-3 py-2 bg-black/30 border border-amber-500/20 rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-amber-500/40"
              />
              {useCaseQuery && (
                <p className="text-[11px] text-amber-400/70 mt-1.5">
                  {highlightedIds.size} agents recommended - highlighted with a glow effect below
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Pipeline Swim Lanes */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-6">
        <div className="space-y-4">
          {SDLC_PHASES.map((phase) => {
            const phaseAgents = getAgentsForPhase(phase);
            const color = PHASE_COLORS[phase];

            return (
              <div
                key={phase}
                className="rounded-2xl border border-white/[0.06] bg-white/[0.01] overflow-hidden"
              >
                {/* Lane Header */}
                <div
                  className="flex items-center gap-3 px-4 py-3 border-b border-white/[0.06]"
                  style={{ borderLeftWidth: "4px", borderLeftColor: color }}
                >
                  <h3 className="font-semibold text-white text-sm">{phase}</h3>
                  <span
                    className="text-[10px] px-2 py-0.5 rounded-full font-medium"
                    style={{
                      backgroundColor: color + "20",
                      color: color,
                    }}
                  >
                    {phaseAgents.length} agents
                  </span>
                </div>

                {/* Agent Cards */}
                <div className="p-3 phase-lane overflow-x-auto">
                  {phaseAgents.length === 0 ? (
                    <p className="text-xs text-gray-600 px-2 py-4 text-center">
                      No matching agents in this phase
                    </p>
                  ) : (
                    <div className="flex gap-2 min-w-min">
                      {phaseAgents.map((agent) => (
                        <div key={agent.id} className="w-[260px] shrink-0">
                          <AgentCard
                            agent={agent}
                            compact
                            highlighted={highlightedIds.has(agent.id)}
                            onClick={() => setSelectedAgent(agent)}
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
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
