"use client";

import { Agent, DIVISION_COLORS } from "@/lib/agents-data";
import { DivisionBadge } from "./DivisionBadge";
import { PhaseBadge } from "./PhaseBadge";

export function AgentCard({
  agent,
  onClick,
  highlighted = false,
  compact = false,
}: {
  agent: Agent;
  onClick?: () => void;
  highlighted?: boolean;
  compact?: boolean;
}) {
  const borderColor = DIVISION_COLORS[agent.division];

  if (compact) {
    return (
      <button
        onClick={onClick}
        className={`w-full text-left p-2.5 rounded-lg border transition-all duration-200 hover:scale-[1.02] ${
          highlighted
            ? "bg-indigo-500/10 border-indigo-500/40 animate-pulse-glow"
            : "bg-white/[0.03] border-white/[0.06] hover:bg-white/[0.06] hover:border-white/10"
        }`}
        style={{
          borderLeftWidth: "3px",
          borderLeftColor: borderColor,
        }}
      >
        <div className="font-medium text-sm text-white truncate">{agent.name}</div>
        <div className="text-[10px] text-gray-500 mt-0.5">{agent.division}</div>
      </button>
    );
  }

  return (
    <button
      onClick={onClick}
      className={`w-full text-left p-4 rounded-xl border transition-all duration-200 hover:scale-[1.01] group ${
        highlighted
          ? "bg-indigo-500/10 border-indigo-500/40 animate-pulse-glow"
          : "bg-white/[0.03] border-white/[0.06] hover:bg-white/[0.06] hover:border-white/10"
      }`}
      style={{
        borderLeftWidth: "3px",
        borderLeftColor: borderColor,
      }}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <h3 className="font-semibold text-sm text-white group-hover:text-indigo-300 transition-colors">
          {agent.name}
        </h3>
        {agent.type === "parent" && (
          <span className="shrink-0 text-[9px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30 font-medium">
            PARENT
          </span>
        )}
      </div>

      <DivisionBadge division={agent.division} />

      <p className="text-xs text-gray-400 mt-2 line-clamp-2 leading-relaxed">
        {agent.description}
      </p>

      <div className="flex flex-wrap gap-1 mt-2.5">
        {agent.phases.map((phase) => (
          <PhaseBadge key={phase} phase={phase} />
        ))}
      </div>
    </button>
  );
}
