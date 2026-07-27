"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Background,
  BackgroundVariant,
  Controls,
  ReactFlow,
  ReactFlowProvider,
  useReactFlow,
  type NodeMouseHandler,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { buildCaseGraph } from "./buildCaseGraph";
import { EntityNode } from "./nodes";
import {
  caseEdges,
  caseEntities,
  formatHUF,
  getEntityById,
  claims,
  type CaseEdge,
  type EntityKind,
} from "@/lib/case-data";
import { Badge } from "@/components/ui";

const nodeTypes = { entity: EntityNode };

const kindLabels: Record<EntityKind, string> = {
  institution: "Intézmény",
  company: "Szervezet",
  person: "Személy",
  document: "Dokumentum",
};

const edgeKinds: CaseEdge["kind"][] = [
  "tulajdonosi",
  "vezetői",
  "szerződéses",
  "finanszírozási",
  "döntéshozói",
  "dokumentumban",
  "hatósági",
  "időbeli",
  "forráshivatkozás",
  "vitatott",
];

function documentYear(id: string): number | null {
  const e = getEntityById(id);
  if (e && e.kind === "document") {
    const y = parseInt(e.date.slice(0, 4), 10);
    return Number.isNaN(y) ? null : y;
  }
  return null;
}

function GraphInner({
  selectedId,
  onSelect,
  focusToken,
  typeFilter,
  edgeFilter,
  yearFrom,
  yearTo,
}: {
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  focusToken: number;
  typeFilter: Set<EntityKind>;
  edgeFilter: Set<CaseEdge["kind"]>;
  yearFrom: number;
  yearTo: number;
}) {
  const { nodes: allNodes, edges: allEdges } = useMemo(() => buildCaseGraph(), []);

  const visibleNodeIds = useMemo(() => {
    const ids = new Set<string>();
    for (const n of allNodes) {
      const entity = getEntityById(n.id);
      if (!entity) continue;
      if (!typeFilter.has(entity.kind)) continue;
      if (entity.kind === "document") {
        const y = documentYear(n.id);
        if (y !== null && (y < yearFrom || y > yearTo)) continue;
      }
      ids.add(n.id);
    }
    return ids;
  }, [allNodes, typeFilter, yearFrom, yearTo]);

  const nodes = useMemo(
    () => allNodes.filter((n) => visibleNodeIds.has(n.id)),
    [allNodes, visibleNodeIds]
  );
  const edgeKindById = useMemo(() => new Map(caseEdges.map((e) => [e.id, e.kind])), []);
  const edges = useMemo(
    () =>
      allEdges.filter(
        (e) =>
          visibleNodeIds.has(e.source) &&
          visibleNodeIds.has(e.target) &&
          edgeFilter.has(edgeKindById.get(e.id) as CaseEdge["kind"])
      ),
    [allEdges, visibleNodeIds, edgeFilter, edgeKindById]
  );

  const { setCenter, getNode } = useReactFlow();

  const styledNodes = useMemo(
    () => nodes.map((n) => ({ ...n, selected: n.id === selectedId })),
    [nodes, selectedId]
  );

  const handleNodeClick: NodeMouseHandler = useCallback(
    (_event, node) => onSelect(node.id),
    [onSelect]
  );

  useEffect(() => {
    if (!selectedId || focusToken === 0) return;
    const node = getNode(selectedId);
    if (node) {
      setCenter(node.position.x + 110, node.position.y + 45, { zoom: 1, duration: 450 });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusToken]);

  const selectedEntity = selectedId ? getEntityById(selectedId) : undefined;
  const relatedClaims = selectedId
    ? claims.filter((c) => c.sourceEntityId === selectedId)
    : [];

  return (
    <div className="grid grid-cols-1 overflow-hidden rounded-sm border border-border-soft lg:grid-cols-[1fr_300px]">
      <div className="h-[70vh] min-h-[440px] bg-paper-alt sm:h-[560px] lg:h-[640px]">
        <ReactFlow
          nodes={styledNodes}
          edges={edges}
          nodeTypes={nodeTypes}
          onNodeClick={handleNodeClick}
          onPaneClick={() => onSelect(null)}
          fitView
          fitViewOptions={{ padding: 0.18 }}
          minZoom={0.2}
          maxZoom={1.75}
          nodesDraggable
          elementsSelectable
          proOptions={{ hideAttribution: false }}
          attributionPosition="bottom-left"
        >
          <Background variant={BackgroundVariant.Dots} gap={22} size={1} color="#ded4bd" />
          <Controls showInteractive={false} position="bottom-right" />
        </ReactFlow>
      </div>
      <div className="min-h-[220px] border-t border-border-soft bg-white p-4 lg:border-l lg:border-t-0">
        {!selectedEntity ? (
          <p className="text-sm text-text-muted">
            Kattints egy csomópontra (intézmény, szervezet, személy vagy dokumentum) a
            részletekért és a kapcsolódó állításokért.
          </p>
        ) : (
          <div>
            <p className="font-mono-meta text-[10px] font-semibold uppercase tracking-wide text-text-muted">
              {selectedEntity.kind === "document" ? selectedEntity.docType : kindLabels[selectedEntity.kind]}
            </p>
            <h4 className="mt-1 font-heading text-sm font-bold leading-snug text-ink">
              {selectedEntity.label}
            </h4>
            {selectedEntity.kind === "person" && (
              <p className="mt-1 text-xs text-text-muted">{selectedEntity.role}</p>
            )}
            {selectedEntity.kind === "document" && (
              <p className="mt-1 font-mono-meta text-xs text-text-muted">
                {selectedEntity.date}
                {selectedEntity.amountHUF ? ` · ${formatHUF(selectedEntity.amountHUF)}` : ""}
              </p>
            )}
            {selectedEntity.note && (
              <p className="mt-2 rounded-sm bg-paper-alt p-2 text-xs text-text-muted">
                {selectedEntity.note}
              </p>
            )}

            {relatedClaims.length > 0 && (
              <div className="mt-3">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-text-muted">
                  Ehhez a forráshoz kötött állítások
                </p>
                <ul className="mt-2 space-y-1.5">
                  {relatedClaims.map((c) => (
                    <li key={c.id}>
                      <Badge tone="copper">{c.type}</Badge>
                      <p className="mt-1 text-xs text-text-muted">{c.statement}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function CaseGraph() {
  const [selectedId, onSelect] = useState<string | null>(null);
  const focusToken = 0;
  const [typeFilter, setTypeFilter] = useState<Set<EntityKind>>(
    new Set(["institution", "company", "person", "document"])
  );
  const [edgeFilter, setEdgeFilter] = useState<Set<CaseEdge["kind"]>>(new Set(edgeKinds));
  const [yearFrom, setYearFrom] = useState(2019);
  const [yearTo, setYearTo] = useState(2024);
  const [view, setView] = useState<"graph" | "list">("graph");

  function toggleType(kind: EntityKind) {
    setTypeFilter((prev) => {
      const next = new Set(prev);
      if (next.has(kind)) next.delete(kind);
      else next.add(kind);
      return next;
    });
  }

  function toggleEdge(kind: CaseEdge["kind"]) {
    setEdgeFilter((prev) => {
      const next = new Set(prev);
      if (next.has(kind)) next.delete(kind);
      else next.add(kind);
      return next;
    });
  }

  const filteredEntities = caseEntities.filter((e) => {
    if (!typeFilter.has(e.kind)) return false;
    if (e.kind === "document") {
      const y = parseInt(e.date.slice(0, 4), 10);
      if (!Number.isNaN(y) && (y < yearFrom || y > yearTo)) return false;
    }
    return true;
  });
  const visibleIds = new Set(filteredEntities.map((e) => e.id));
  const filteredEdges = caseEdges.filter(
    (e) => visibleIds.has(e.source) && visibleIds.has(e.target) && edgeFilter.has(e.kind)
  );

  return (
    <div>
      <div className="rounded-sm border border-border-soft bg-white p-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">
              Csomóponttípus szerint
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {(Object.keys(kindLabels) as EntityKind[]).map((kind) => (
                <button
                  key={kind}
                  type="button"
                  aria-pressed={typeFilter.has(kind)}
                  onClick={() => toggleType(kind)}
                  className={`rounded-full border px-3 py-1 text-xs font-medium ${
                    typeFilter.has(kind)
                      ? "border-maroon-700 bg-maroon-50 text-maroon-700"
                      : "border-border text-text-muted"
                  }`}
                >
                  {kindLabels[kind]}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">
              Időszak (dokumentum éve)
            </p>
            <div className="mt-2 flex items-center gap-2 text-sm">
              <label className="sr-only" htmlFor="year-from">Kezdő év</label>
              <select
                id="year-from"
                value={yearFrom}
                onChange={(e) => setYearFrom(Number(e.target.value))}
                className="rounded-sm border border-border px-2 py-1.5 text-sm"
              >
                {[2019, 2020, 2021, 2022, 2023, 2024].map((y) => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
              <span className="text-text-muted">–</span>
              <label className="sr-only" htmlFor="year-to">Záró év</label>
              <select
                id="year-to"
                value={yearTo}
                onChange={(e) => setYearTo(Number(e.target.value))}
                className="rounded-sm border border-border px-2 py-1.5 text-sm"
              >
                {[2019, 2020, 2021, 2022, 2023, 2024].map((y) => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </div>
          </div>

          <div role="tablist" aria-label="Gráf nézet" className="inline-flex rounded-sm border border-border bg-white p-1">
            <button
              type="button"
              role="tab"
              aria-selected={view === "graph"}
              onClick={() => setView("graph")}
              className={`rounded-sm px-3 py-1.5 text-xs font-semibold ${
                view === "graph" ? "bg-maroon-700 text-white" : "text-text-muted"
              }`}
            >
              Gráf nézet
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={view === "list"}
              onClick={() => setView("list")}
              className={`rounded-sm px-3 py-1.5 text-xs font-semibold ${
                view === "list" ? "bg-maroon-700 text-white" : "text-text-muted"
              }`}
            >
              Listanézet
            </button>
          </div>
        </div>

        <div className="mt-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">
            Kapcsolattípus szerint
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {edgeKinds.map((kind) => (
              <button
                key={kind}
                type="button"
                aria-pressed={edgeFilter.has(kind)}
                onClick={() => toggleEdge(kind)}
                className={`rounded-full border px-3 py-1 text-xs font-medium ${
                  edgeFilter.has(kind)
                    ? "border-copper-600 bg-copper-50 text-copper-700"
                    : "border-border text-text-muted"
                }`}
              >
                {kind}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4">
        {view === "graph" ? (
          <ReactFlowProvider>
            <GraphInner
              selectedId={selectedId}
              onSelect={onSelect}
              focusToken={focusToken}
              typeFilter={typeFilter}
              edgeFilter={edgeFilter}
              yearFrom={yearFrom}
              yearTo={yearTo}
            />
          </ReactFlowProvider>
        ) : (
          <div className="rounded-sm border border-border-soft bg-white p-5">
            <h3 className="font-heading text-base font-bold text-ink">
              Csomópontok listanézetben ({filteredEntities.length})
            </h3>
            <ul className="mt-4 space-y-3">
              {filteredEntities.map((e) => (
                <li key={e.id} className="border-b border-border-soft pb-3 last:border-0">
                  <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">
                    {e.kind === "document" ? e.docType : kindLabels[e.kind]}
                  </p>
                  <p className="font-semibold text-ink">{e.label}</p>
                  {e.kind === "document" && (
                    <p className="font-mono-meta text-xs text-text-muted">
                      {e.date}
                      {e.amountHUF ? ` · ${formatHUF(e.amountHUF)}` : ""} · Kibocsátó: {e.issuer}
                    </p>
                  )}
                  {e.kind === "person" && <p className="text-xs text-text-muted">{e.role}</p>}
                  {e.note && <p className="mt-1 text-xs text-text-muted">{e.note}</p>}
                </li>
              ))}
            </ul>

            <h3 className="mt-6 font-heading text-base font-bold text-ink">
              Kapcsolatok listanézetben ({filteredEdges.length})
            </h3>
            <table className="mt-4 w-full min-w-[480px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-border-soft text-left text-xs uppercase tracking-wide text-text-muted">
                  <th className="py-2 pr-3">Forrás</th>
                  <th className="py-2 pr-3">Kapcsolat</th>
                  <th className="py-2">Cél</th>
                </tr>
              </thead>
              <tbody>
                {filteredEdges.map((e) => (
                  <tr key={e.id} className="border-b border-border-soft last:border-0">
                    <td className="py-2 pr-3">{getEntityById(e.source)?.label}</td>
                    <td className="py-2 pr-3 text-copper-700">{e.label}</td>
                    <td className="py-2">{getEntityById(e.target)?.label}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
