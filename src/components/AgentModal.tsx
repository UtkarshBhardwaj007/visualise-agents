"use client";

import { Agent, getAgentConnections, DIVISION_COLORS } from "@/lib/agents-data";
import { DivisionBadge } from "./DivisionBadge";
import { PhaseBadge } from "./PhaseBadge";
import { useEffect, useCallback } from "react";

export function AgentModal({
  agent,
  onClose,
  onNavigate,
}: {
  agent: Agent;
  onClose: () => void;
  onNavigate?: (agentId: string) => void;
}) {
  const connections = getAgentConnections(agent.id);
  const borderColor = DIVISION_COLORS[agent.division];

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [handleKeyDown]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div
        className="relative w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-2xl border bg-[#111118] animate-fade-in"
        style={{ borderColor: borderColor + "40" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="sticky top-0 z-10 p-5 pb-4 border-b border-white/5 bg-[#111118]/95 backdrop-blur-sm"
          style={{
            borderTopWidth: "3px",
            borderTopColor: borderColor,
          }}
        >
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-lg font-bold text-white">{agent.name}</h2>
              <div className="flex items-center gap-2 mt-1.5">
                <DivisionBadge division={agent.division} size="md" />
                {agent.type === "parent" && (
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30 font-medium">
                    PARENT AGENT
                  </span>
                )}
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="p-5 space-y-5">
          {/* Description */}
          <div>
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
              Description
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed">{agent.description}</p>
          </div>

          {/* SDLC Phases */}
          <div>
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
              SDLC Phases
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {agent.phases.map((phase) => (
                <PhaseBadge key={phase} phase={phase} size="md" />
              ))}
            </div>
          </div>

          {/* Tools */}
          <div>
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
              Tools & Technologies
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {agent.tools.map((tool) => (
                <span
                  key={tool}
                  className="text-xs px-2.5 py-1 rounded-lg bg-white/5 text-gray-300 border border-white/5"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* Use Cases */}
          <div>
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
              Use Cases
            </h3>
            <ul className="space-y-1.5">
              {agent.useCases.map((uc) => (
                <li key={uc} className="flex items-start gap-2 text-sm text-gray-300">
                  <span className="text-indigo-400 mt-1 shrink-0">&#x2022;</span>
                  {uc}
                </li>
              ))}
            </ul>
          </div>

          {/* Related Agents */}
          {connections.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                Related Agents ({connections.length})
              </h3>
              <div className="space-y-1.5">
                {connections.map((conn, i) => (
                  <button
                    key={i}
                    onClick={() => onNavigate?.(conn.agent.id)}
                    className="w-full flex items-center justify-between p-2.5 rounded-lg bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] hover:border-white/10 transition-all text-left group"
                  >
                    <div className="flex items-center gap-2">
                      <div
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: DIVISION_COLORS[conn.agent.division] }}
                      />
                      <span className="text-sm text-gray-300 group-hover:text-white transition-colors">
                        {conn.agent.name}
                      </span>
                    </div>
                    <span className="text-[10px] text-gray-500 shrink-0">
                      {conn.direction === "to" ? conn.type : `${conn.type} (from)`}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Source File */}
          <div className="pt-3 border-t border-white/5">
            <p className="text-[11px] text-gray-600 font-mono">
              ~/.claude/agents/{agent.file}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
