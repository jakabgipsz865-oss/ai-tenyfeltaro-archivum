"use client";

import { FormEvent, useState } from "react";
import { orgPlaceholders } from "@/lib/site-config";

type Status = "idle" | "submitting" | "sent" | "not_configured" | "error";

const involvementOptions = [
  "Dokumentumok rendszerezése",
  "OCR-ellenőrzés",
  "Tényellenőrzés",
  "Pénzügyi elemzés",
  "Jogi szakértelem",
  "Adatvizualizáció",
  "Helyi ügyismeret",
  "Sajtó- és kommunikációs segítség",
  "Technikai fejlesztés",
  "Civil partnerség",
  "Egyéb",
];

interface FormState {
  name: string;
  email: string;
  involvement: string;
  message: string;
  consent: boolean;
  company: string; // honeypot
}

const initialState: FormState = {
  name: "",
  email: "",
  involvement: "",
  message: "",
  consent: false,
  company: "",
};

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function validate(): boolean {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) next.name = "Add meg a teljes neved (legalább 2 karakter).";
    if (!isValidEmail(form.email.trim())) next.email = "Érvényes e-mail-címet adj meg.";
    if (!form.involvement) next.involvement = "Válaszd ki, hogyan szeretnél bekapcsolódni.";
    if (!form.consent) next.consent = "Az adatkezelési tájékoztató elfogadása kötelező a beküldéshez.";
    if (form.message.length > 2000) next.message = "Az üzenet legfeljebb 2000 karakter lehet.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setStatus("submitting");
    try {
      const res = await fetch("/api/kapcsolodj-be", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok && data.status === "sent") {
        setStatus("sent");
      } else if (res.ok && data.status === "not_configured") {
        setStatus("not_configured");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const messageSummary = `Név: ${form.name}\nE-mail: ${form.email}\nKapcsolódás módja: ${form.involvement}\nÜzenet:\n${form.message || "-"}`;

  async function copyToClipboard() {
    try {
      await navigator.clipboard.writeText(messageSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  }

  const mailtoHref = `mailto:${orgPlaceholders.contactEmail.replace(/[[\]]/g, "")}?subject=${encodeURIComponent(
    "Bekapcsolódás – AI Tényfeltáró Archívum"
  )}&body=${encodeURIComponent(messageSummary)}`;

  if (status === "sent") {
    return (
      <div className="rounded-sm border border-verified-100 bg-verified-50 p-6 text-verified-700">
        <h3 className="font-heading text-lg font-bold">Köszönjük a jelentkezést!</h3>
        <p className="mt-2 text-sm leading-relaxed">
          Üzeneted megérkezett. Hamarosan felvesszük veled a kapcsolatot a megadott e-mail-címen.
        </p>
      </div>
    );
  }

  if (status === "not_configured" || status === "error") {
    return (
      <div className="rounded-sm border border-copper-100 bg-copper-50 p-6 text-copper-700">
        <h3 className="font-heading text-lg font-bold">
          Az online beküldés jelenleg előkészítés alatt áll
        </h3>
        <p className="mt-2 text-sm leading-relaxed">
          Üzeneted <strong>nem veszett el</strong>, de az automatikus online elküldés technikai
          integrációja még nincs aktiválva. Kérjük, válassz az alábbi lehetőségek közül, hogy
          biztosan eljusson hozzánk:
        </p>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <a
            href={mailtoHref}
            className="inline-flex items-center justify-center rounded-sm bg-maroon-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-maroon-900"
          >
            Küldés e-mail-kliensben
          </a>
          <button
            type="button"
            onClick={copyToClipboard}
            className="inline-flex items-center justify-center rounded-sm border border-border bg-white px-4 py-2.5 text-sm font-semibold text-text hover:bg-paper-alt"
          >
            {copied ? "Vágólapra másolva ✓" : "Üzenet másolása vágólapra"}
          </button>
        </div>
        <p className="mt-4 text-xs text-copper-700">
          Alternatív elérhetőség: {orgPlaceholders.contactEmail}
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-4 text-xs font-semibold text-copper-700 underline underline-offset-2"
        >
          Vissza az űrlaphoz
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5" aria-describedby="form-note">
      <p id="form-note" className="text-sm text-text-muted">
        A csillaggal (*) jelölt mezők kitöltése kötelező. Az online beküldés véglegesítéséig az
        üzeneted biztonságosan, adatvesztés nélkül is eljuttatható hozzánk — erről a beküldés után
        adunk tájékoztatást.
      </p>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="company">Cég</label>
        <input
          id="company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.company}
          onChange={(e) => update("company", e.target.value)}
        />
      </div>

      <Field label="Név" htmlFor="name" error={errors.name} required>
        <input
          id="name"
          type="text"
          autoComplete="name"
          value={form.name}
          onChange={(e) => update("name", e.target.value)}
          className={inputClass(!!errors.name)}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "name-error" : undefined}
        />
      </Field>

      <Field label="E-mail cím" htmlFor="email" error={errors.email} required>
        <input
          id="email"
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={(e) => update("email", e.target.value)}
          className={inputClass(!!errors.email)}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
        />
      </Field>

      <Field label="Hogyan szeretnél bekapcsolódni?" htmlFor="involvement" error={errors.involvement} required>
        <select
          id="involvement"
          value={form.involvement}
          onChange={(e) => update("involvement", e.target.value)}
          className={inputClass(!!errors.involvement)}
          aria-invalid={!!errors.involvement}
          aria-describedby={errors.involvement ? "involvement-error" : undefined}
        >
          <option value="">Válassz egy lehetőséget</option>
          {involvementOptions.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Rövid üzenet" htmlFor="message" error={errors.message}>
        <textarea
          id="message"
          rows={5}
          maxLength={2000}
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
          className={inputClass(!!errors.message)}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
      </Field>

      <div>
        <label className="flex items-start gap-3 text-sm text-text-muted">
          <input
            type="checkbox"
            checked={form.consent}
            onChange={(e) => update("consent", e.target.checked)}
            className="mt-1 h-4 w-4 shrink-0 rounded border-border text-maroon-700 focus-visible:outline-maroon-700"
            aria-invalid={!!errors.consent}
            aria-describedby={errors.consent ? "consent-error" : undefined}
          />
          <span>
            Hozzájárulok, hogy a megadott adataimat a{" "}
            <a href="/adatkezeles" className="text-maroon-700 underline underline-offset-2">
              adatkezelési tájékoztatóban
            </a>{" "}
            leírtak szerint, a kapcsolatfelvétel céljából kezeljék. *
          </span>
        </label>
        {errors.consent && (
          <p id="consent-error" role="alert" className="mt-1.5 text-xs font-medium text-maroon-700">
            {errors.consent}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex w-full items-center justify-center rounded-sm bg-maroon-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-maroon-900 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === "submitting" ? "Küldés…" : "Jelentkezés elküldése"}
      </button>
    </form>
  );
}

function inputClass(hasError: boolean) {
  return `w-full rounded-sm border px-3 py-2.5 text-sm text-text focus-visible:outline-maroon-700 ${
    hasError ? "border-maroon-600" : "border-border"
  }`;
}

function Field({
  label,
  htmlFor,
  error,
  required,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="block text-sm font-semibold text-text">
        {label} {required && <span className="text-maroon-700">*</span>}
      </label>
      <div className="mt-1.5">{children}</div>
      {error && (
        <p id={`${htmlFor}-error`} role="alert" className="mt-1.5 text-xs font-medium text-maroon-700">
          {error}
        </p>
      )}
    </div>
  );
}
