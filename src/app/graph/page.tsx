"use client";

import { useState, useRef, useCallback, useMemo, useEffect } from "react";
import dynamic from "next/dynamic";
import {
  agents,
  relationships,
  DIVISIONS,
  Division,
  DIVISION_COLORS,
  Agent,
  getAgentConnections,
} from "@/lib/agents-data";
import { SearchBar } from "@/components/SearchBar";
import { AgentModal } from "@/components/AgentModal";

const ForceGraph2D = dynamic(() => import("react-force-graph-2d"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-full">
      <div className="text-gray-500 text-sm">Loading graph...</div>
    </div>
  ),
});

interface GraphNode {
  id: string;
  name: string;
  division: Division;
  val: number;
  description: string;
  color: string;
  agent: Agent;
}

interface GraphLink {
  source: string;
  target: string;
  label: string;
  type: string;
}

export default function GraphPage() {
  const [search, setSearch] = useState("");
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [hoveredNode, setHoveredNode] = useState<GraphNode | null>(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });
  const containerRef = useRef<HTMLDivElement>(null);
  const graphRef = useRef<any>(null);

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setDimensions({ width: rect.width, height: rect.height });
      }
    };
    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  const graphData = useMemo(() => {
    // Build connection counts
    const connectionCounts: Record<string, number> = {};
    agents.forEach((a) => (connectionCounts[a.id] = 0));
    relationships.forEach((r) => {
      connectionCounts[r.source] = (connectionCounts[r.source] || 0) + 1;
      connectionCounts[r.target] = (connectionCounts[r.target] || 0) + 1;
    });

    const nodes: GraphNode[] = agents.map((agent) => ({
      id: agent.id,
      name: agent.name,
      division: agent.division,
      val: Math.max(2, (connectionCounts[agent.id] || 0) * 1.5 + 2),
      description: agent.description,
      color: DIVISION_COLORS[agent.division],
      agent,
    }));

    const nodeIds = new Set(nodes.map((n) => n.id));
    const links: GraphLink[] = relationships
      .filter((r) => nodeIds.has(r.source) && nodeIds.has(r.target))
      .map((r) => ({
        source: r.source,
        target: r.target,
        label: r.label,
        type: r.type,
      }));

    return { nodes, links };
  }, []);

  const searchMatchIds = useMemo(() => {
    if (!search.trim()) return new Set<string>();
    const lower = search.toLowerCase();
    return new Set(
      agents
        .filter(
          (a) =>
            a.name.toLowerCase().includes(lower) ||
            a.description.toLowerCase().includes(lower) ||
            a.division.toLowerCase().includes(lower)
        )
        .map((a) => a.id)
    );
  }, [search]);

  const nodeCanvasObject = useCallback(
    (node: any, ctx: CanvasRenderingContext2D, globalScale: number) => {
      const graphNode = node as GraphNode;
      const isMatched = search && searchMatchIds.has(graphNode.id);
      const isHovered = hoveredNode?.id === graphNode.id;
      const isDimmed = search && !isMatched;

      const baseSize = Math.sqrt(graphNode.val) * 2;
      const size = isHovered ? baseSize * 1.3 : baseSize;

      // Glow effect for matched/hovered
      if (isMatched || isHovered) {
        ctx.beginPath();
        ctx.arc(node.x, node.y, size + 4, 0, 2 * Math.PI);
        ctx.fillStyle = graphNode.color + "30";
        ctx.fill();
      }

      // Node circle
      ctx.beginPath();
      ctx.arc(node.x, node.y, size, 0, 2 * Math.PI);
      ctx.fillStyle = isDimmed ? graphNode.color + "30" : graphNode.color;
      ctx.fill();

      // Border
      ctx.strokeStyle = isDimmed ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.2)";
      ctx.lineWidth = 0.5;
      ctx.stroke();

      // Label
      if (globalScale > 0.8 || isHovered || isMatched) {
        const label = graphNode.name;
        const fontSize = Math.max(10 / globalScale, 2);
        ctx.font = `${isHovered || isMatched ? "bold " : ""}${fontSize}px sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        ctx.fillStyle = isDimmed ? "rgba(255,255,255,0.15)" : "rgba(255,255,255,0.85)";
        ctx.fillText(label, node.x, node.y + size + 2);
      }
    },
    [search, searchMatchIds, hoveredNode]
  );

  const linkCanvasObject = useCallback(
    (link: any, ctx: CanvasRenderingContext2D) => {
      const source = link.source;
      const target = link.target;
      if (!source.x || !target.x) return;

      const isRelevant =
        search &&
        (searchMatchIds.has(source.id) || searchMatchIds.has(target.id));
      const isDimmed = search && !isRelevant;

      ctx.beginPath();
      ctx.moveTo(source.x, source.y);
      ctx.lineTo(target.x, target.y);
      ctx.strokeStyle = isDimmed
        ? "rgba(255,255,255,0.02)"
        : isRelevant
        ? "rgba(99,102,241,0.4)"
        : "rgba(255,255,255,0.06)";
      ctx.lineWidth = isRelevant ? 1.5 : 0.5;
      ctx.stroke();
    },
    [search, searchMatchIds]
  );

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <div className="border-b border-white/5 bg-[#0a0a0f]/80 backdrop-blur-sm sticky top-16 z-40">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-3">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 max-w-md">
              <SearchBar
                value={search}
                onChange={setSearch}
                placeholder="Search to highlight nodes..."
              />
            </div>

            {/* Legend */}
            <div className="flex flex-wrap items-center gap-2">
              {DIVISIONS.map((div) => (
                <div key={div} className="flex items-center gap-1.5">
                  <div
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: DIVISION_COLORS[div] }}
                  />
                  <span className="text-[10px] text-gray-500">{div}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Graph Container */}
      <div ref={containerRef} className="flex-1 relative" style={{ minHeight: "calc(100vh - 8rem)" }}>
        <ForceGraph2D
          ref={graphRef}
          graphData={graphData}
          width={dimensions.width}
          height={dimensions.height}
          backgroundColor="#0a0a0f"
          nodeCanvasObject={nodeCanvasObject}
          nodePointerAreaPaint={(node: any, color: string, ctx: CanvasRenderingContext2D) => {
            const size = Math.sqrt((node as GraphNode).val) * 2 + 4;
            ctx.beginPath();
            ctx.arc(node.x, node.y, size, 0, 2 * Math.PI);
            ctx.fillStyle = color;
            ctx.fill();
          }}
          linkCanvasObject={linkCanvasObject}
          onNodeHover={(node: any) => setHoveredNode(node as GraphNode | null)}
          onNodeClick={(node: any) => {
            const graphNode = node as GraphNode;
            setSelectedAgent(graphNode.agent);
          }}
          d3AlphaDecay={0.02}
          d3VelocityDecay={0.3}
          warmupTicks={50}
          cooldownTicks={100}
          enableZoomInteraction={true}
          enablePanInteraction={true}
        />

        {/* Hovered node tooltip */}
        {hoveredNode && !selectedAgent && (
          <div className="absolute top-4 right-4 w-64 p-3 rounded-xl bg-[#111118]/95 backdrop-blur-sm border border-white/10 animate-fade-in pointer-events-none">
            <div className="flex items-center gap-2 mb-1.5">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: hoveredNode.color }}
              />
              <h3 className="text-sm font-semibold text-white">{hoveredNode.name}</h3>
            </div>
            <p className="text-[11px] text-gray-500 mb-1">{hoveredNode.division}</p>
            <p className="text-xs text-gray-400 line-clamp-3">{hoveredNode.description}</p>
            <p className="text-[10px] text-gray-600 mt-2">
              {getAgentConnections(hoveredNode.id).length} connections - click to view details
            </p>
          </div>
        )}

        {/* Zoom controls */}
        <div className="absolute bottom-4 right-4 flex flex-col gap-1">
          <button
            onClick={() => graphRef.current?.zoomToFit(400, 50)}
            className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-colors text-xs"
            title="Fit to view"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
            </svg>
          </button>
        </div>

        {/* Search info overlay */}
        {search && (
          <div className="absolute bottom-4 left-4 text-xs text-gray-500 bg-[#0a0a0f]/80 px-3 py-1.5 rounded-lg border border-white/5">
            {searchMatchIds.size} nodes highlighted
          </div>
        )}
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
