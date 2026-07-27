import Link from "next/link";
import Container from "./Container";
import { footerLinks, orgPlaceholders, siteConfig } from "@/lib/site-config";

export default function Footer() {
  return (
    <footer className="border-t border-border-soft bg-ink text-text-onink">
      <Container className="py-12">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5 font-heading text-base font-bold">
              <span
                aria-hidden="true"
                className="flex h-8 w-8 items-center justify-center rounded-sm border-2 border-white/40 font-mono-meta text-[10px] font-black text-white"
              >
                TA
              </span>
              <span>AI Tényfeltáró Archívum</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-text-onink-muted">
              {siteConfig.tagline}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-text-onink-muted">
              {siteConfig.status}
            </p>
          </div>

          <nav aria-label="Projekt oldalai">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-white">
              A projekt
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {footerLinks.project.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-text-onink-muted hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Részvétel">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-white">
              Részvétel
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {footerLinks.participate.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-text-onink-muted hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h2 className="mt-6 text-sm font-semibold uppercase tracking-wide text-white">
              Kapcsolat
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-text-onink-muted">
              <li>{orgPlaceholders.contactEmail}</li>
              <li>{orgPlaceholders.socialLinks}</li>
            </ul>
          </nav>

          <nav aria-label="Jogi dokumentumok">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-white">
              Jogi tudnivalók
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {footerLinks.legal.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-text-onink-muted hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-text-onink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {orgPlaceholders.legalName}. Minden jog fenntartva.
          </p>
          <p>
            Finanszírozási információ: [EGT &amp; Norvég Civil Alap támogatói jelölés helye —
            csak a támogatási döntés és az arculati szabályok szerinti időponttól]
          </p>
        </div>
      </Container>
    </footer>
  );
}
