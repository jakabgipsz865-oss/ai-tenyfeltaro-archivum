import type { Metadata } from "next";
import Container from "@/components/Container";
import CaseGraph from "@/components/casegraph/CaseGraph";
import {
  Badge,
  Card,
  DisclaimerBanner,
  H2,
  PageHero,
  Section,
} from "@/components/ui";
import {
  affectedResponses,
  caseEntities,
  changelog,
  claims,
  financialSummary,
  flagExample,
  flagStatusDescriptions,
  formatHUF,
  openQuestions,
  timelineEvents,
} from "@/lib/case-data";

export const metadata: Metadata = {
  title: "Ügyakta-demó",
  description:
    "Teljes egészében fiktív, oktatási célú demonstrációs ügyakta: dokumentumjegyzék, idővonal, interaktív kapcsolati gráf, állítás–forrás mátrix, AI-jelzés folyamat és érintetti válaszok.",
};

const claimTypeTone = {
  "dokumentált tény": "verified",
  "hivatalos megállapítás": "slate",
  "hatósági eljárási tény": "slate",
  "érintetti állítás": "copper",
  "sajtóban megjelent állítás": "copper",
  "AI által jelzett összefüggés": "review",
  "elemzői következtetés": "review",
  "nem igazolt állítás": "neutral",
  "vitatott állítás": "maroon",
} as const;

const documents = caseEntities.filter((e) => e.kind === "document");

const sections = [
  { id: "attekintes", label: "Áttekintés" },
  { id: "dokumentumjegyzek", label: "Dokumentumjegyzék" },
  { id: "idovonal", label: "Idővonal" },
  { id: "grafi", label: "Kapcsolati gráf" },
  { id: "allitas-forras", label: "Állítás–forrás mátrix" },
  { id: "penzugyi", label: "Pénzügyi összesítés" },
  { id: "nyitott-kerdesek", label: "Nyitott kérdések" },
  { id: "ai-jelzesek", label: "AI-jelzések" },
  { id: "erintetti-valaszok", label: "Érintetti válaszok" },
  { id: "valtozasnaplo", label: "Változásnapló" },
];

export default function CaseFilePage() {
  return (
    <>
      <PageHero
        eyebrow="Ügyakta-demó"
        title="Kőrisváros piaccsarnok-ügye"
        lead="Teljes egészében fiktív, oktatási célú demonstrációs ügyakta — bemutatja, hogyan állna össze egy valódi ügy dokumentumjegyzékből, idővonalból, kapcsolati gráfból, állítás–forrás mátrixból és emberi ellenőrzésből."
      >
        <div className="mt-6 flex flex-wrap gap-2">
          <Badge tone="copper">Teljes egészében fiktív</Badge>
          <Badge tone="slate">Publikálási és ellenőrzési státusz: emberi ellenőrzés alatt</Badge>
          <Badge tone="neutral">Érintett időszak: 2019–2024</Badge>
        </div>
      </PageHero>

      <Section>
        <Container>
          <DisclaimerBanner tone="maroon">
            <strong>Ez az ügyakta teljes egészében kitalált.</strong> Kőrisváros, minden
            szervezet, személy, dokumentum, dátum és összeg fiktív — nem vonatkozik valós
            önkormányzatra, cégre, személyre vagy ügyre. Az AI itt sem tesz korrupciós vagy
            büntetőjogi megállapítást: kizárólag rendszerezi az anyagot és ellenőrzési kérdéseket
            generál. Jogerős hatósági vagy bírósági döntés hiányában az oldal senkit nem nyilvánít
            korruptnak.
          </DisclaimerBanner>

          <nav aria-label="Ügyakta szakaszai" className="mt-8 flex flex-wrap gap-2">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="rounded-full border border-border bg-white px-3 py-1.5 text-xs font-medium text-text-muted hover:border-maroon-700 hover:text-maroon-700"
              >
                {s.label}
              </a>
            ))}
          </nav>
        </Container>
      </Section>

      <Section id="attekintes" tone="alt">
        <Container>
          <H2>Áttekintés</H2>
          <div className="prose-content mt-4 max-w-3xl">
            <p>
              2019-ben Kőrisváros Önkormányzata (fiktív) hosszú távú üzemeltetési szerződést kötött
              a Piactér Üzemeltető Kft.-vel (fiktív) a városi piaccsarnok üzemeltetésére. 2021-ben a
              szerződést módosították: az éves bérleti díjat a felére csökkentették. 2022-ben egy
              állampolgár közérdekű adatigénylést nyújtott be a döntés indoklásának megismerésére,
              amit az önkormányzat elutasított. A felügyeleti felülvizsgálat részleges
              adatkiadást rendelt el, a belső ellenőrzés pedig eljárásrendi hiányosságot — de
              jogszabálysértést nem — állapított meg. Az érintett üzemeltető cég válaszában piaci
              indoklást adott a díjcsökkentésre.
            </p>
            <p>
              Az alábbi szakaszok ugyanennek a fiktív ügynek különböző nézeteit mutatják be:
              dokumentumjegyzék, idővonal, kapcsolati gráf, állítás–forrás mátrix, pénzügyi
              összesítés, nyitott kérdések, AI-jelzés folyamat, érintetti válaszok és
              változásnapló.
            </p>
          </div>
        </Container>
      </Section>

      <Section id="dokumentumjegyzek">
        <Container>
          <H2>Dokumentumjegyzék</H2>
          <p className="mt-3 max-w-2xl text-text-muted">
            Az ügyhöz kapcsolódó, feldolgozott dokumentumok — mindegyik fiktív.
          </p>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {documents.map((doc) => (
              <Card key={doc.id}>
                <p className="font-mono-meta text-[10px] font-semibold uppercase tracking-wide text-text-muted">
                  {doc.docType}
                </p>
                <h3 className="mt-1 font-heading text-sm font-bold leading-snug text-ink">
                  {doc.label}
                </h3>
                <dl className="mt-2 space-y-1 font-mono-meta text-[11px] text-text-muted">
                  <div className="flex justify-between gap-2">
                    <dt>Dátum</dt>
                    <dd>{doc.date}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt>Kibocsátó</dt>
                    <dd className="text-right">{doc.issuer}</dd>
                  </div>
                  {doc.amountHUF != null && (
                    <div className="flex justify-between gap-2">
                      <dt>Összeg</dt>
                      <dd>{formatHUF(doc.amountHUF)}</dd>
                    </div>
                  )}
                </dl>
                {doc.note && (
                  <p className="mt-2 rounded-sm bg-paper-alt p-2 text-xs text-text-muted">
                    {doc.note}
                  </p>
                )}
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section id="idovonal" tone="alt">
        <Container>
          <H2>Idővonal</H2>
          <p className="mt-3 max-w-2xl text-text-muted">
            Az események dátum, típus és bizonyossági státusz szerint rendezve.
          </p>
          <ol className="relative mt-10 space-y-8 border-l-2 border-copper-100 pl-8 sm:pl-10">
            {timelineEvents.map((ev) => (
              <li key={ev.id} className="relative">
                <span className="absolute -left-[41px] top-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-maroon-700 bg-white sm:-left-[49px]">
                  <span className="h-2.5 w-2.5 rounded-full bg-maroon-700" />
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone="neutral">{ev.date}</Badge>
                  <Badge tone="slate">{ev.category}</Badge>
                  <Badge
                    tone={
                      ev.certainty === "dokumentált tény"
                        ? "verified"
                        : ev.certainty === "hatósági megállapítás"
                          ? "slate"
                          : ev.certainty === "érintetti állítás"
                            ? "copper"
                            : "neutral"
                    }
                  >
                    {ev.certainty}
                  </Badge>
                </div>
                <h3 className="mt-2 font-heading text-lg font-bold text-ink">{ev.title}</h3>
                <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-text-muted">
                  {ev.description}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section id="grafi">
        <Container>
          <H2>Kapcsolati gráf</H2>
          <p className="mt-3 max-w-2xl text-text-muted">
            Intézmények, szervezetek, személyek és dokumentumok kapcsolatai. A gráf mozgatható,
            nagyítható és kattintható; szűrhető csomóponttípus, kapcsolattípus és időszak szerint.
            Minden információ Listanézetben, táblázatos formában is elérhető.
          </p>
          <div className="mt-6">
            <CaseGraph />
          </div>
        </Container>
      </Section>

      <Section id="allitas-forras" tone="alt">
        <Container>
          <H2>Állítás–forrás mátrix</H2>
          <p className="mt-3 max-w-2xl text-text-muted">
            Minden lényeges állítás forráshoz, kibocsátóhoz és ellenőrzési státuszhoz kötve.
          </p>
          <div className="mt-6 space-y-4">
            {claims.map((c) => (
              <Card key={c.id}>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone={claimTypeTone[c.type]}>{c.type}</Badge>
                  <Badge tone={c.status === "ellenőrzött" ? "verified" : c.status === "ellenőrzés alatt" ? "review" : "neutral"}>
                    {c.status}
                  </Badge>
                  <span className="font-mono-meta text-[11px] text-text-muted">
                    {c.identifiedBy === "ember" ? "Ember azonosította" : "AI azonosította, emberi jóváhagyással"}
                  </span>
                </div>
                <p className="mt-2 font-medium text-ink">{c.statement}</p>
                <dl className="mt-3 grid grid-cols-1 gap-x-6 gap-y-1 font-mono-meta text-[11px] text-text-muted sm:grid-cols-2">
                  <div className="flex justify-between gap-2 sm:justify-start sm:gap-2">
                    <dt className="font-semibold">Kibocsátó:</dt>
                    <dd>{c.issuer}</dd>
                  </div>
                  <div className="flex justify-between gap-2 sm:justify-start sm:gap-2">
                    <dt className="font-semibold">Dátum:</dt>
                    <dd>{c.date}</dd>
                  </div>
                  <div className="flex justify-between gap-2 sm:justify-start sm:gap-2">
                    <dt className="font-semibold">Forrás típusa:</dt>
                    <dd>{c.sourceKind}</dd>
                  </div>
                  {c.sourceSection && (
                    <div className="flex justify-between gap-2 sm:justify-start sm:gap-2">
                      <dt className="font-semibold">Szakasz:</dt>
                      <dd>{c.sourceSection}</dd>
                    </div>
                  )}
                </dl>
                <p className="mt-3 border-t border-border-soft pt-3 text-xs text-text-muted">
                  <span className="font-semibold text-text">Jogi megjegyzés: </span>
                  {c.legalNote}
                </p>
                {c.affectedResponse && (
                  <p className="mt-2 text-xs text-copper-700">
                    <span className="font-semibold">Érintetti válasz: </span>
                    {c.affectedResponse}
                  </p>
                )}
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section id="penzugyi">
        <Container>
          <H2>Pénzügyi összesítés</H2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card>
              <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">
                Eredeti éves díj (2019)
              </p>
              <p className="mt-1 font-heading text-2xl font-bold text-ink">
                {formatHUF(financialSummary.originalAnnualFeeHUF)}
              </p>
            </Card>
            <Card>
              <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">
                Módosított éves díj (2021-től)
              </p>
              <p className="mt-1 font-heading text-2xl font-bold text-ink">
                {formatHUF(financialSummary.revisedAnnualFeeHUF)}
              </p>
            </Card>
            <Card>
              <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">
                Éves különbözet
              </p>
              <p className="mt-1 font-heading text-2xl font-bold text-copper-700">
                {formatHUF(financialSummary.annualDifferenceHUF)}
              </p>
            </Card>
            <Card>
              <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">
                Becsült halmozott különbözet ({financialSummary.periodCoveredYears} év)
              </p>
              <p className="mt-1 font-heading text-2xl font-bold text-copper-700">
                {formatHUF(financialSummary.cumulativeDifferenceEstimateHUF)}
              </p>
            </Card>
          </div>
          <p className="mt-4 max-w-2xl text-xs text-text-muted">{financialSummary.note}</p>
        </Container>
      </Section>

      <Section id="nyitott-kerdesek" tone="alt">
        <Container>
          <H2>Nyitott kérdések</H2>
          <p className="mt-3 max-w-2xl text-text-muted">
            Ezekre a kérdésekre a jelenleg feldolgozott dokumentumok nem adnak választ.
          </p>
          <ul className="mt-6 space-y-3">
            {openQuestions.map((q) => (
              <li key={q} className="flex items-start gap-3 rounded-sm border border-copper-100 bg-copper-50 p-4 text-sm text-copper-700">
                <span aria-hidden="true">?</span>
                {q}
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section id="ai-jelzesek">
        <Container>
          <H2>AI-jelzések és flagfolyamat</H2>
          <Card className="mt-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-heading text-lg font-bold text-ink">{flagExample.title}</h3>
              <Badge tone="review">{flagExample.currentStatus}</Badge>
            </div>
            <ol className="mt-4 space-y-3">
              {flagExample.detectedSteps.map((step, i) => (
                <li key={step} className="flex gap-3 text-sm text-text-muted">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-maroon-700 font-mono-meta text-xs font-bold text-white">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
            <div className="mt-4 rounded-sm border border-maroon-100 bg-maroon-50 p-4 text-sm font-semibold text-maroon-700">
              {flagExample.requiredDisclaimer}
            </div>
          </Card>

          <details className="mt-6 rounded-sm border border-border-soft bg-white p-5">
            <summary className="cursor-pointer text-sm font-semibold text-ink">
              A rendszer összes lehetséges flag-státusza
            </summary>
            <ul className="mt-3 space-y-2.5">
              {Object.entries(flagStatusDescriptions).map(([status, desc]) => (
                <li key={status} className="text-xs">
                  <span
                    className={`font-semibold ${
                      status === flagExample.currentStatus ? "text-maroon-700" : "text-ink"
                    }`}
                  >
                    {status}
                    {status === flagExample.currentStatus && " — jelenlegi állapot"}
                  </span>
                  <p className="mt-0.5 text-text-muted">{desc}</p>
                </li>
              ))}
            </ul>
          </details>
        </Container>
      </Section>

      <Section id="erintetti-valaszok" tone="alt">
        <Container>
          <H2>Érintetti válaszok</H2>
          <div className="mt-6 space-y-4">
            {affectedResponses.map((r) => (
              <Card key={r.id}>
                <h3 className="font-heading text-base font-bold text-ink">{r.respondent}</h3>
                <dl className="mt-2 space-y-1 font-mono-meta text-[11px] text-text-muted">
                  <div className="flex gap-2">
                    <dt className="font-semibold">Megkeresés dátuma:</dt>
                    <dd>{r.contactedOn}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="font-semibold">Válasz érkezett:</dt>
                    <dd>{r.responseReceivedOn ?? "Nem érkezett válasz"}</dd>
                  </div>
                </dl>
                <p className="mt-3 text-sm text-text-muted">
                  <span className="font-semibold text-text">Feltett kérdések: </span>
                  {r.questionsAsked}
                </p>
                {r.responseText ? (
                  <p className="mt-2 rounded-sm bg-paper-alt p-3 text-sm italic text-text">
                    {r.responseText}
                  </p>
                ) : (
                  <p className="mt-2 rounded-sm border border-copper-100 bg-copper-50 p-3 text-sm text-copper-700">
                    A megkeresésre a szerkesztési határidőig nem érkezett válasz. Ez a
                    válaszadás hiányának ténye — nem bűnösséget jelent.
                  </p>
                )}
                <p className="mt-3 border-t border-border-soft pt-3 text-xs text-text-muted">
                  {r.editorialNote}
                </p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section id="valtozasnaplo">
        <Container>
          <H2>Változásnapló</H2>
          <ul className="mt-6 space-y-3">
            {changelog.map((c) => (
              <li key={c.id} className="flex flex-wrap items-baseline gap-3 border-b border-border-soft pb-3">
                <span className="font-mono-meta text-xs font-semibold text-text-muted">{c.date}</span>
                <span className="text-sm text-text">{c.description}</span>
                <span className="ml-auto text-xs text-text-muted">{c.author}</span>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
    </>
  );
}
