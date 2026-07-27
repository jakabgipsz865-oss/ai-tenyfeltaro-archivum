import Container from "@/components/Container";
import HeroIllustration from "@/components/HeroIllustration";
import {
  Badge,
  Card,
  CTAButton,
  Eyebrow,
  H2,
  Lead,
  Section,
  StatCard,
} from "@/components/ui";
import { siteConfig } from "@/lib/site-config";

const modules = [
  {
    title: "Módszertan",
    desc: "16 lépéses, lépésenként dokumentált folyamat — mit végez automatikusan a rendszer, és mit dönt el ember.",
    href: "/modszertan",
  },
  {
    title: "Ügyakta-demó",
    desc: "Egy teljes, fiktív ügy dokumentumjegyzékkel, idővonallal, kapcsolati gráffal és állítás–forrás mátrixszal.",
    href: "/ugyakta",
  },
  {
    title: "Forrásarchívum",
    desc: "Dokumentumközpontú, szűrhető archívumnézet — típus, kibocsátó, dátum és ellenőrzési státusz szerint.",
    href: "/forrasarchivum",
  },
  {
    title: "Etika, jog és adatvédelem",
    desc: "Forrásellenőrzés, adatminimalizálás, érintetti válaszadás, helyreigazítás és a korrupciós minősítés tilalma.",
    href: "/etika-jog-adatvedelem",
  },
];

const solutionSteps = [
  { n: 1, title: "Leltár", desc: "A meglévő iratok forrása, státusza és minősége rögzített." },
  { n: 2, title: "Kapcsolás", desc: "Az AI idővonalat, szereplő- és pénzkapcsolatokat javasol ellenőrzésre." },
  { n: 3, title: "Ellenőrzés", desc: "Jogi, pénzügyi és tényellenőrzési kapuk választják el a tényt a feltételezéstől." },
  { n: 4, title: "Nyilvánosság", desc: "Közérthető, forrásalapú ügyakta és válaszadási felület készül." },
  { n: 5, title: "Elszámoltathatóság", desc: "Állampolgári támogatás és hivatalos intézményi lépés kapcsolódik az ügyhöz." },
];

const trustPoints = [
  "Minden nyilvánosságra kerülő állítás elsődleges dokumentumhoz vagy hatósági forráshoz van kötve.",
  "Az AI nem hoz jogi minősítést, és nem állapít meg korrupciót vagy bűnösséget.",
  "Jogerős hatósági vagy bírósági döntés hiányában a rendszer senkit nem nyilváníthat korruptnak.",
  "Az érintett személyek és intézmények dokumentált válaszadási lehetőséget kapnak.",
  "A nyers és a nyilvános archívum szigorúan elkülönül; a személyes adatok kezelése minimalizált.",
  "Minden publikálási döntést jogi és tényellenőrző szakember hagy jóvá.",
];

export default function HomePage() {
  return (
    <>
      <Section tone="ink" className="relative overflow-hidden py-16 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            background:
              "radial-gradient(60% 50% at 12% 15%, rgba(122,35,49,0.35), transparent), radial-gradient(50% 50% at 90% 90%, rgba(161,90,37,0.22), transparent)",
          }}
        />
        <Container className="relative grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Badge tone="copper">Előkészítés alatt álló civil projekt</Badge>
            <h1 className="mt-4 font-heading text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl">
              AI Tényfeltáró <span className="text-copper-100">Archívum</span>
            </h1>
            <p className="mt-4 max-w-xl text-xl font-medium text-copper-50">
              {siteConfig.tagline}
            </p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-text-onink-muted">
              {siteConfig.description}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CTAButton href="/modszertan" variant="primary">
                Ismerd meg a módszertant
              </CTAButton>
              <CTAButton href="/ugyakta" variant="secondary">
                Nézd meg a demonstrációs ügyaktát
              </CTAButton>
            </div>
            <p className="mt-6 text-xs text-text-onink-muted">{siteConfig.status}</p>
          </div>
          <HeroIllustration />
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <Eyebrow>A probléma</Eyebrow>
              <H2 className="mt-2">A rendezetlen iratanyag önmagában nem teremt átláthatóságot</H2>
              <Lead className="mt-4">
                Közpénzügyi és korrupciógyanús ügyekben gyakran több száz oldalnyi, egymástól
                elszakított dokumentum áll rendelkezésre — a nyilvánosság mégis csak részleteket,
                politikai állításokat vagy nehezen ellenőrizhető összefoglalókat ismer.
              </Lead>
            </div>
            <div className="space-y-5 text-text-muted">
              <p>
                Nehéz megállapítani, melyik irat hiteles és aktuális, milyen dokumentumok
                kapcsolódnak egymáshoz, mi tekinthető bizonyított ténynek, mi csupán állításnak, és
                mely kérdések maradtak megválaszolatlanul.
              </p>
              <p>
                A bizonyítékok nélküli vagy túlzó korrupciós vádak ugyanakkor alááshatják a civil
                fellépés hitelességét, sérthetik az érintettek jogait, és elterelhetik a figyelmet
                a valóban bizonyítható kérdésekről.
              </p>
              <p>
                Ezért a projekt nem „leleplező gépet”, hanem felelős civil bizonyítékkezelési és
                elszámoltathatósági modellt hoz létre.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="alt">
        <Container>
          <div className="max-w-2xl">
            <Eyebrow>A megoldás</Eyebrow>
            <H2 className="mt-2">Öt lépés a rendezetlen archívumtól az elszámoltathatóságig</H2>
            <Lead className="mt-4">
              A technológia gyorsítja a feldolgozást — a tény és a feltételezés szétválasztása
              mindig emberi, jogi és pénzügyi ellenőrzésen múlik.
            </Lead>
          </div>
          <ol className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {solutionSteps.map((s) => (
              <li key={s.n}>
                <Card className="h-full">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-maroon-700 font-mono-meta text-sm font-bold text-white">
                    {s.n}
                  </span>
                  <h3 className="mt-3 font-heading text-base font-bold text-ink">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">{s.desc}</p>
                </Card>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-xl">
              <Eyebrow>Tervezett eredmények</Eyebrow>
              <H2 className="mt-2">Mit tervezünk elérni három ügyben</H2>
            </div>
            <Badge tone="copper">Tervezett célértékek — nem elért eredmények</Badge>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            <StatCard value="3" label="feldolgozott ügy" />
            <StatCard value="400+" label="leltározott dokumentum" />
            <StatCard value="250+" label="technikailag feldolgozott irat" />
            <StatCard value="25" label="képzett önkéntes" />
            <StatCard value="300" label="petíciós támogatás (célérték)" />
            <StatCard value="100" label="eseményrésztvevő" />
          </div>
        </Container>
      </Section>

      <Section tone="alt">
        <Container>
          <div className="max-w-2xl">
            <Eyebrow>Az archívum fő moduljai</Eyebrow>
            <H2 className="mt-2">Négy pillér, egy közös módszertan</H2>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {modules.map((m) => (
              <Card key={m.title}>
                <h3 className="font-heading text-lg font-bold text-ink">{m.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">{m.desc}</p>
                <div className="mt-4">
                  <CTAButton href={m.href} variant="ghost">
                    Megnyitás →
                  </CTAButton>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <Eyebrow>AI és emberi kontroll</Eyebrow>
              <H2 className="mt-2">Az AI rendszerez, az ember minősít</H2>
              <p className="mt-4 text-text-muted">
                Az AI segíti az OCR-t, a duplikációfelismerést, a szereplők, összegek és dátumok
                kinyerését, az idővonalak és kapcsolati térképek összeállítását. Korrupciós vagy
                büntetőjogi megállapítást nem tesz — kizárólag rendszerez és ellenőrzési
                kérdéseket generál.
              </p>
              <div className="mt-6">
                <CTAButton href="/modszertan" variant="ghost">
                  A teljes módszertan megismerése →
                </CTAButton>
              </div>
            </div>
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {trustPoints.map((t) => (
                <li
                  key={t}
                  className="flex items-start gap-3 rounded-sm border border-border-soft bg-white p-4 text-sm text-text-muted"
                >
                  <svg
                    aria-hidden="true"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="mt-0.5 shrink-0 text-maroon-700"
                  >
                    <path
                      d="M20 6L9 17l-5-5"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <Section tone="ink">
        <Container className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl">
              Nézd meg a demonstrációs ügyaktát, vagy kapcsolódj be
            </h2>
            <p className="mt-2 max-w-xl text-text-onink-muted">
              A fiktív, oktatási célú ügyakta bemutatja, hogyan nézne ki a felület valódi,
              ellenőrzött dokumentumokkal.
            </p>
          </div>
          <div className="flex flex-shrink-0 flex-col gap-3 sm:flex-row">
            <CTAButton href="/ugyakta" variant="primary">
              Ügyakta megnyitása
            </CTAButton>
            <CTAButton href="/kapcsolodj-be" variant="secondary">
              Kapcsolódj be
            </CTAButton>
          </div>
        </Container>
      </Section>
    </>
  );
}
