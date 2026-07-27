"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Container from "./Container";
import { mainNav } from "@/lib/site-config";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [lastPathname, setLastPathname] = useState(pathname);

  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-border-soft bg-paper/95 backdrop-blur supports-[backdrop-filter]:bg-paper/85">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-3 px-5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 font-heading text-lg font-bold tracking-tight text-ink"
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border-2 border-ink bg-paper font-mono-meta text-xs font-black text-ink"
          >
            TA
          </span>
          <span className="whitespace-nowrap">
            AI Tényfeltáró <span className="text-maroon-700">Archívum</span>
          </span>
        </Link>

        <nav
          aria-label="Fő navigáció"
          className="hidden min-w-0 xl:flex xl:items-center xl:gap-0.5"
        >
          {mainNav.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap rounded-sm px-2.5 py-2 text-[13px] font-medium transition-colors ${
                  active
                    ? "bg-maroon-50 text-maroon-700"
                    : "text-text-muted hover:bg-paper-alt hover:text-text"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden shrink-0 xl:block">
          <Link
            href="/kapcsolodj-be"
            className="whitespace-nowrap rounded-sm bg-maroon-700 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-maroon-900"
          >
            Kapcsolódj be
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex shrink-0 items-center justify-center rounded-sm border border-border p-2 text-ink xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Menü bezárása" : "Menü megnyitása"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="border-t border-border-soft bg-paper xl:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {mainNav.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-sm px-3 py-3 text-base font-medium ${
                    active ? "bg-maroon-50 text-maroon-700" : "text-text hover:bg-paper-alt"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/kapcsolodj-be"
              className="mt-2 rounded-sm bg-maroon-700 px-4 py-3 text-center text-base font-semibold text-white"
            >
              Kapcsolódj be
            </Link>
          </Container>
        </div>
      )}
    </header>
  );
}
