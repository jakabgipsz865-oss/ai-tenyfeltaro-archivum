"use client";

import { useMemo, useState } from "react";
import { archiveOnlyDocuments, caseEntities } from "@/lib/case-data";
import { Badge, Card } from "@/components/ui";

const ALL = "Összes";

interface UnifiedDoc {
  id: string;
  title: string;
  docType: string;
  date: string;
  issuer: string;
  caseLabel: string;
  status: string;
  personalDataStatus: string;
}

const caseDocuments: UnifiedDoc[] = caseEntities
  .filter((e) => e.kind === "document")
  .map((e) => ({
    id: e.id,
    title: e.label,
    docType: e.docType,
    date: e.date,
    issuer: e.issuer,
    caseLabel: "Kőrisváros piaccsarnok-ügy (fiktív)",
    status: "feldolgozott",
    personalDataStatus: "adatvédelmi ellenőrzésen átesett",
  }));

const extraDocuments: UnifiedDoc[] = archiveOnlyDocuments.map((d) => ({
  id: d.id,
  title: d.title,
  docType: d.docType,
  date: d.date,
  issuer: d.issuer,
  caseLabel: `Még nem publikált ügyhöz rendelve (${d.topic})`,
  status: d.status,
  personalDataStatus: d.personalDataStatus,
}));

const allDocuments = [...caseDocuments, ...extraDocuments];

export default function ArchiveClient() {
  const [docType, setDocType] = useState(ALL);
  const [issuer, setIssuer] = useState(ALL);
  const [year, setYear] = useState(ALL);
  const [caseLabel, setCaseLabel] = useState(ALL);
  const [status, setStatus] = useState(ALL);

  const docTypes = useMemo(
    () => Array.from(new Set(allDocuments.map((d) => d.docType))).sort(),
    []
  );
  const issuers = useMemo(
    () => Array.from(new Set(allDocuments.map((d) => d.issuer))).sort(),
    []
  );
  const years = useMemo(
    () => Array.from(new Set(allDocuments.map((d) => d.date.slice(0, 4)))).sort().reverse(),
    []
  );
  const cases = useMemo(
    () => Array.from(new Set(allDocuments.map((d) => d.caseLabel))).sort(),
    []
  );
  const statuses = useMemo(
    () => Array.from(new Set(allDocuments.map((d) => d.status))).sort(),
    []
  );

  const filtered = allDocuments.filter((d) => {
    if (docType !== ALL && d.docType !== docType) return false;
    if (issuer !== ALL && d.issuer !== issuer) return false;
    if (year !== ALL && !d.date.startsWith(year)) return false;
    if (caseLabel !== ALL && d.caseLabel !== caseLabel) return false;
    if (status !== ALL && d.status !== status) return false;
    return true;
  });

  function resetFilters() {
    setDocType(ALL);
    setIssuer(ALL);
    setYear(ALL);
    setCaseLabel(ALL);
    setStatus(ALL);
  }

  return (
    <div>
      <form
        aria-label="Forrásarchívum szűrők"
        className="grid grid-cols-1 gap-4 rounded-sm border border-border-soft bg-paper-alt p-5 sm:grid-cols-2 lg:grid-cols-5"
        onSubmit={(e) => e.preventDefault()}
      >
        <FilterSelect label="Dokumentumtípus" value={docType} onChange={setDocType} options={[ALL, ...docTypes]} />
        <FilterSelect label="Kibocsátó" value={issuer} onChange={setIssuer} options={[ALL, ...issuers]} />
        <FilterSelect label="Év" value={year} onChange={setYear} options={[ALL, ...years]} />
        <FilterSelect label="Ügy" value={caseLabel} onChange={setCaseLabel} options={[ALL, ...cases]} />
        <FilterSelect label="Feldolgozási státusz" value={status} onChange={setStatus} options={[ALL, ...statuses]} />
      </form>

      <div className="mt-4 flex items-center justify-between gap-3">
        <p className="text-sm text-text-muted" role="status" aria-live="polite">
          {filtered.length} dokumentum felel meg a szűrésnek ({allDocuments.length} közül).
        </p>
        <button
          type="button"
          onClick={resetFilters}
          className="rounded-sm border border-border bg-white px-3 py-1.5 text-xs font-semibold text-text hover:bg-paper-alt"
        >
          Szűrők törlése
        </button>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((d) => (
          <Card key={d.id}>
            <p className="font-mono-meta text-[10px] font-semibold uppercase tracking-wide text-text-muted">
              {d.docType}
            </p>
            <h3 className="mt-1 font-heading text-sm font-bold leading-snug text-ink">
              {d.title}
            </h3>
            <dl className="mt-2 space-y-1 font-mono-meta text-[11px] text-text-muted">
              <div className="flex justify-between gap-2">
                <dt>Dátum</dt>
                <dd>{d.date}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt>Kibocsátó</dt>
                <dd className="text-right">{d.issuer}</dd>
              </div>
            </dl>
            <p className="mt-2 text-xs text-text-muted">{d.caseLabel}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <Badge tone={d.status === "feldolgozott" ? "verified" : "review"}>{d.status}</Badge>
              <Badge tone="slate">{d.personalDataStatus}</Badge>
            </div>
            <p className="mt-3 border-t border-border-soft pt-2 text-[11px] italic text-text-muted">
              Eredeti fájl és digitális lenyomat helye: demóban nem elérhető.
            </p>
          </Card>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-8 rounded-sm border border-border-soft bg-white p-6 text-center text-text-muted">
          Nincs a szűrésnek megfelelő dokumentum. Próbáld meg tágítani a keresést.
        </p>
      )}
    </div>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  const id = `filter-${label.toLowerCase().replace(/\s+/g, "-")}`;
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-xs font-semibold text-text-muted">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-sm border border-border bg-white px-3 py-2 text-sm text-text focus-visible:outline-maroon-700"
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}
