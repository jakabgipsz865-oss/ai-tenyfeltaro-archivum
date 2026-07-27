import { ReactNode } from "react";
import Link from "next/link";

export function Section({
  children,
  className = "",
  id,
  tone = "default",
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  tone?: "default" | "alt" | "ink";
}) {
  const toneClass =
    tone === "alt" ? "bg-paper-alt" : tone === "ink" ? "bg-ink text-text-onink" : "bg-paper";
  return (
    <section id={id} className={`${toneClass} py-16 sm:py-20 ${className}`}>
      {children}
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-sm font-semibold uppercase tracking-widest text-maroon-700">
      {children}
    </p>
  );
}

export function H1({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h1 className={`font-heading text-4xl font-bold tracking-tight text-ink sm:text-5xl ${className}`}>
      {children}
    </h1>
  );
}

export function H2({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h2 className={`font-heading text-2xl font-bold tracking-tight text-ink sm:text-3xl ${className}`}>
      {children}
    </h2>
  );
}

export function Lead({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`text-lg leading-relaxed text-text-muted ${className}`}>{children}</p>
  );
}

export function PageHero({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  children?: ReactNode;
}) {
  return (
    <div className="border-b border-border-soft bg-paper-alt py-14 sm:py-16">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-2 max-w-3xl font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-text-muted">{lead}</p>
        {children}
      </div>
    </div>
  );
}

export function CTAButton({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-sm px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline-offset-2";
  const styles = {
    primary: "bg-maroon-700 text-white hover:bg-maroon-900",
    secondary: "bg-white text-ink border border-border hover:bg-paper-alt",
    ghost: "text-maroon-700 hover:bg-maroon-50",
  } as const;
  return (
    <Link href={href} className={`${base} ${styles[variant]} ${className}`}>
      {children}
    </Link>
  );
}

export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-sm border border-border-soft bg-white p-6 shadow-sm ${className}`}
    >
      {children}
    </div>
  );
}

export function Placeholder({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-sm border border-dashed border-copper-600/60 bg-copper-50 px-2 py-0.5 font-mono-meta text-[0.85em] text-copper-700">
      {children}
    </span>
  );
}

export type BadgeTone = "maroon" | "copper" | "slate" | "verified" | "review" | "neutral";

export function Badge({
  children,
  tone = "slate",
}: {
  children: ReactNode;
  tone?: BadgeTone;
}) {
  const toneClass: Record<BadgeTone, string> = {
    maroon: "bg-maroon-50 text-maroon-700 border-maroon-100",
    copper: "bg-copper-50 text-copper-700 border-copper-100",
    slate: "bg-slate-50 text-slate-700 border-slate-100",
    verified: "bg-verified-50 text-verified-700 border-verified-100",
    review: "bg-review-50 text-review-700 border-review-100",
    neutral: "bg-paper-alt text-text-muted border-border-soft",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${toneClass[tone]}`}
    >
      {children}
    </span>
  );
}

export function StatCard({
  value,
  label,
  note,
}: {
  value: string;
  label: string;
  note?: string;
}) {
  return (
    <div className="rounded-sm border border-border-soft bg-white p-6">
      <p className="font-heading text-3xl font-bold text-ink">{value}</p>
      <p className="mt-1 text-sm font-medium text-text-muted">{label}</p>
      {note && <p className="mt-2 text-xs text-text-muted">{note}</p>}
    </div>
  );
}

export function DisclaimerBanner({
  children,
  tone = "copper",
}: {
  children: ReactNode;
  tone?: "copper" | "maroon";
}) {
  const styles =
    tone === "maroon"
      ? "border-maroon-100 bg-maroon-50 text-maroon-700"
      : "border-copper-100 bg-copper-50 text-copper-700";
  return (
    <div role="note" className={`flex items-start gap-3 rounded-sm border p-4 text-sm ${styles}`}>
      <svg
        aria-hidden="true"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        className="mt-0.5 shrink-0"
      >
        <path
          d="M12 9v4m0 4h.01M10.29 3.86l-8.18 14.18A1.5 1.5 0 003.44 20h17.12a1.5 1.5 0 001.33-2.18L13.71 3.86a1.5 1.5 0 00-2.42 0z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div>{children}</div>
    </div>
  );
}

export function FAQItem({ q, a }: { q: string; a: ReactNode }) {
  return (
    <details className="group rounded-sm border border-border-soft bg-white p-5 open:shadow-sm">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink marker:content-none">
        <span>{q}</span>
        <svg
          aria-hidden="true"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          className="shrink-0 text-maroon-700 transition-transform group-open:rotate-45"
        >
          <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </summary>
      <div className="mt-3 text-sm leading-relaxed text-text-muted">{a}</div>
    </details>
  );
}

export function ProcessStep({
  index,
  title,
  automated,
  human,
  publish,
  internal,
  control,
}: {
  index: number;
  title: string;
  automated: string;
  human: string;
  publish: string;
  internal: string;
  control: string;
}) {
  return (
    <div className="relative rounded-sm border border-border-soft bg-white p-6">
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-maroon-700 font-mono-meta text-sm font-bold text-white">
          {index}
        </span>
        <h3 className="font-heading text-lg font-bold text-ink">{title}</h3>
      </div>
      <dl className="mt-4 space-y-3 text-sm">
        <div>
          <dt className="font-semibold text-text">Mi történik automatikusan</dt>
          <dd className="text-text-muted">{automated}</dd>
        </div>
        <div>
          <dt className="font-semibold text-maroon-700">Mi történik emberi döntéssel</dt>
          <dd className="text-text-muted">{human}</dd>
        </div>
        <div>
          <dt className="font-semibold text-verified-700">Mi kerülhet nyilvánosságra</dt>
          <dd className="text-text-muted">{publish}</dd>
        </div>
        <div>
          <dt className="font-semibold text-text">Mi marad belső használatú</dt>
          <dd className="text-text-muted">{internal}</dd>
        </div>
        <div>
          <dt className="font-semibold text-review-700">Milyen ellenőrzés szükséges</dt>
          <dd className="text-text-muted">{control}</dd>
        </div>
      </dl>
    </div>
  );
}
