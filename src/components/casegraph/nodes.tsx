import { Handle, Position, type NodeProps } from "@xyflow/react";
import { formatHUF, type CaseEntity } from "@/lib/case-data";

const handleStyle = { width: 8, height: 8, background: "#9a9186", border: "2px solid white" };

function NodeHandles() {
  return (
    <>
      <Handle type="target" position={Position.Top} id="t" style={handleStyle} isConnectable={false} />
      <Handle type="source" position={Position.Bottom} id="b" style={handleStyle} isConnectable={false} />
      <Handle type="target" position={Position.Left} id="l" style={handleStyle} isConnectable={false} />
      <Handle type="source" position={Position.Right} id="r" style={handleStyle} isConnectable={false} />
    </>
  );
}

const kindIcon: Record<CaseEntity["kind"], string> = {
  institution: "🏛",
  company: "🏢",
  person: "🧑",
  document: "📄",
};

const kindLabel: Record<CaseEntity["kind"], string> = {
  institution: "Intézmény (fiktív)",
  company: "Szervezet (fiktív)",
  person: "Személy (fiktív)",
  document: "Dokumentum",
};

export interface CaseNodeData extends Record<string, unknown> {
  entity: CaseEntity;
  flagged: boolean;
}

export function EntityNode({ data, selected }: NodeProps) {
  const { entity, flagged } = data as CaseNodeData;
  const isPerson = entity.kind === "person";

  return (
    <div
      className={`w-[220px] border-2 bg-white p-3 shadow-sm ${
        isPerson ? "rounded-full text-center" : "rounded-sm"
      } ${selected ? "border-maroon-700 ring-2 ring-maroon-100" : flagged ? "border-review-600" : "border-border-soft"}`}
    >
      <NodeHandles />
      <div className={`flex items-center gap-2 ${isPerson ? "justify-center" : ""}`}>
        <span className="text-base leading-none" aria-hidden="true">
          {kindIcon[entity.kind]}
        </span>
        <span className="font-mono-meta text-[9px] font-semibold uppercase tracking-wide text-text-muted">
          {entity.kind === "document" ? entity.docType : kindLabel[entity.kind]}
        </span>
        {flagged && (
          <span className="ml-auto text-xs" title="AI-jelzés érinti" aria-hidden="true">
            ⚠
          </span>
        )}
      </div>
      <p className="mt-1.5 line-clamp-3 text-[12px] font-semibold leading-snug text-ink">
        {entity.label}
      </p>
      {entity.kind === "person" && (
        <p className="mt-1 text-[10px] text-text-muted">{entity.role}</p>
      )}
      {entity.kind === "company" && entity.sublabel && (
        <p className="mt-1 text-[10px] text-text-muted">{entity.sublabel}</p>
      )}
      {entity.kind === "document" && (
        <p className="mt-1 font-mono-meta text-[10px] font-medium text-text-muted">
          {entity.date}
          {entity.amountHUF ? ` · ${formatHUF(entity.amountHUF)}` : ""}
        </p>
      )}
    </div>
  );
}
