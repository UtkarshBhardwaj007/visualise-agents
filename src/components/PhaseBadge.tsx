"use client";

import { SDLCPhase, PHASE_BG_CLASSES } from "@/lib/agents-data";

export function PhaseBadge({
  phase,
  size = "sm",
}: {
  phase: SDLCPhase;
  size?: "sm" | "md";
}) {
  const sizeClasses = size === "sm" ? "text-[10px] px-2 py-0.5" : "text-xs px-2.5 py-1";

  return (
    <span
      className={`inline-flex items-center rounded-full border font-medium ${PHASE_BG_CLASSES[phase]} ${sizeClasses}`}
    >
      {phase}
    </span>
  );
}
