import { MarkerType } from "@xyflow/react";
import { caseEdges, caseEntities, claims, type CaseEdge } from "@/lib/case-data";
import type { CaseNodeData } from "./nodes";

const EDGE_COLORS: Record<CaseEdge["kind"], string> = {
  tulajdonosi: "#a15a25",
  vezetői: "#a15a25",
  szerződéses: "#52657a",
  finanszírozási: "#52657a",
  döntéshozói: "#7a2331",
  dokumentumban: "#9a9186",
  hatósági: "#7a2331",
  időbeli: "#9a9186",
  forráshivatkozás: "#52657a",
  vitatott: "#a6790a",
};

function pickHandles(a: { x: number; y: number }, b: { x: number; y: number }) {
  if (a.x === b.x) {
    return a.y <= b.y
      ? { sourceHandle: "b", targetHandle: "t" }
      : { sourceHandle: "t", targetHandle: "b" };
  }
  return a.x < b.x
    ? { sourceHandle: "r", targetHandle: "l" }
    : { sourceHandle: "l", targetHandle: "r" };
}

// Entities referenced by at least one claim in the state-source matrix are
// visually flagged in the graph, so the two views stay in sync.
const flaggedIds = new Set(
  claims.filter((c) => c.sourceEntityId).map((c) => c.sourceEntityId as string)
);

export function buildCaseGraph() {
  const entityById = new Map(caseEntities.map((e) => [e.id, e]));

  const nodes = caseEntities.map((entity) => ({
    id: entity.id,
    type: "entity",
    position: { x: entity.x, y: entity.y },
    data: { entity, flagged: flaggedIds.has(entity.id) } satisfies CaseNodeData,
  }));

  const edges = caseEdges.map((edge) => {
    const source = entityById.get(edge.source);
    const target = entityById.get(edge.target);
    const handles = source && target ? pickHandles(source, target) : {};
    const color = EDGE_COLORS[edge.kind];
    const isVitatott = edge.kind === "vitatott";

    return {
      id: edge.id,
      source: edge.source,
      target: edge.target,
      ...handles,
      type: "smoothstep",
      label: edge.label,
      labelStyle: { fontSize: 10, fill: "#3d3833", fontWeight: 600 },
      labelBgStyle: { fill: "#ffffff", fillOpacity: 0.92 },
      labelBgPadding: [4, 2] as [number, number],
      labelBgBorderRadius: 3,
      style: {
        stroke: color,
        strokeWidth: isVitatott ? 2.5 : 1.75,
        strokeDasharray: isVitatott ? "6 4" : undefined,
      },
      markerEnd: { type: MarkerType.ArrowClosed, color, width: 14, height: 14 },
    };
  });

  return { nodes, edges };
}
