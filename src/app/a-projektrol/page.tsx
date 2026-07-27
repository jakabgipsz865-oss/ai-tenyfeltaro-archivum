import type { Metadata } from "next";
import Container from "@/components/Container";
import { Card, CTAButton, H2, PageHero, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "A projektről",
  description:
    "Az AI Tényfeltáró Archívum társadalmi problémája, célja, célcsoportjai és a bizonyítékgráf-alapú AI-módszertan bemutatása — civil dokumentumfeldolgozó és ügyarchiváló rendszer.",
};

const activities = [
  { code: "B1", title: "Dokumentumleltár és ügykiválasztás", desc: "Legalább 400 tételes előzetes leltár, pontozásos ügykiválasztási mátrix, három ügy jogi és pénzügyi előszűrése." },
  { code: "B2", title: "Biztonságos digitalizálás és OCR", desc: "Legalább 250 dokumentum technikai feldolgozása, titkosított tárhely, hozzáférési szerepkörök, incidensnapló." },
  { code: "B3", title: "AI-alapú bizonyítékgráf és idővonal", desc: "Szereplő-, összeg- és dátumkinyerés, javasolt idővonal és dokumentumkapcsolati gráf, ellentmondásjelzés." },
  { code: "B4", title: "Jogi, pénzügyi és tényellenőrzés", desc: "Állítás–forrás mátrix, jogi minősítés, pénzügyi/számviteli ellenőrzés, érintetti megkeresés és válaszadás." },
  { code: "B5", title: "Három nyilvános ügyakta", desc: "Standardizált ügyoldalak, interaktív idővonal és kapcsolati gráf, tény/állítás/nyitott kérdés modul." },
  { code: "B6", title: "„A bizonyíték beszél” kampány", desc: "Ügyindító bemutatók, önkéntesképzés, közérthető tartalmak, petíciós/állampolgári támogatási akció." },
  { code: "B7", title: "Intézményi érdekérvényesítés és zárás", desc: "Iktatott intézményi megkeresések, konzultációk, hatásmérés, módszertani kézikönyv, fenntarthatóság." },
];

const audiences = [
  { title: "Az ügyek által érintett helyi közösségek", desc: "Közpénz, közvagyon vagy helyi döntés következményeit viselik közvetlenül." },
  { title: "Dokumentumellenőrző önkéntesek", desc: "Módszertant és biztonságos szerepet kapnak a közérdekű ügyek ellenőrzésében." },
  { title: "Illetékes intézmények és döntéshozók", desc: "Pontos, forráshivatkozott kérdésekre és megvalósítható javaslatokra reagálhatnak." },
  { title: "Újságírók, szakértők, civil szervezetek", desc: "Ellenőrzött forráscsomagot, módszertant és feldolgozható helyi ügyet kapnak." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="A projektről"
        title="Meglévő dokumentumokból ellenőrizhető, forrásalapú ügyakták"
        lead="Az AI Tényfeltáró Archívum a szervezet birtokában lévő, több száz előkészített dokumentumot alakítja három, aktuális közérdekű ügyben bizonyíték-alapú civil akcióvá."
      />

      <Section>
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="prose-content max-w-none">
            <h2>A társadalmi probléma</h2>
            <p>
              Közpénzügyi és korrupciógyanús ügyekben gyakori, hogy a nyilvánosság számára csak
              részletek, egymástól elszakított dokumentumok vagy erősen leegyszerűsített
              állítások jelennek meg. A nagy mennyiségű irat feldolgozása szakértelmet és időt
              igényel, a civil szervezetek pedig ritkán rendelkeznek olyan egységes módszerrel,
              amely a dokumentumok hitelességét, összefüggéseit, személyes adatait, jogi
              státuszát és kommunikációs felhasználhatóságát egyszerre kezeli.
            </p>
            <p>
              A probléma kétoldalú. Egyrészt a közösségek nem jutnak közérthető, ellenőrizhető
              információhoz a közpénzügyi döntésekről. Másrészt a bizonyítékok nélküli vagy túlzó
              korrupciós vádak alááshatják a civil fellépés hitelességét, sérthetik az érintettek
              jogait, és elterelhetik a figyelmet a valóban bizonyítható kérdésekről.
            </p>

            <h2>Projektcélok</h2>
            <ul>
              <li>
                A meglévő dokumentumállományból legalább 400 fájlt leltárba venni, és legalább
                250 dokumentumot technikailag feldolgozni, OCR-rel és forrásstátusszal ellátni.
              </li>
              <li>
                Három aktuális, közpénzügyi vagy közvagyoni ügyet kiválasztani, és ügyenként
                ellenőrzött, forráshivatkozásokkal ellátott nyilvános ügyaktát készíteni.
              </li>
              <li>
                Legalább 25 önkéntest bevonni dokumentumellenőrzési és kampányfeladatba, összesen
                legalább 100 főt elérni nyilvános eseményeken.
              </li>
              <li>
                Mindhárom ügyben hivatalos intézményi megkeresést vagy közérdekű adatigénylést
                benyújtani, legalább 15 fő részvételével konzultációt kezdeményezni.
              </li>
              <li>
                Legalább 300 támogató bevonásával petíciós/állampolgári támogatási akciót
                megvalósítani, és legalább egy ügyben dokumentálható intézményi lépést elérni.
              </li>
            </ul>

            <h2>Társadalmi és demokratikus relevancia</h2>
            <p>
              A projekt hosszú távú célja a bizonyíték-alapú civil elszámoltathatóság kultúrájának
              erősítése. A közösségek számára világossá válik, hogy a korrupciógyanú nem politikai
              jelszó, hanem dokumentumokkal, pontos kérdésekkel, jogszerű eljárásokkal és
              ellenőrizhető intézményi válaszokkal kezelendő közérdekű probléma.
            </p>

            <h2>Innováció</h2>
            <p>
              A technológiai innováció a bizonyítékgráf és az ellenőrzési lánc összekapcsolása. A
              rendszer dokumentumonként rögzíti a forrást, a keletkezési időt, a dokumentumtípust,
              a hivatkozott más iratokat, a szereplőket, összegeket és dátumokat. Az AI javaslatot
              tesz kapcsolatokra és ellentmondásokra, de minden kapcsolatot ember hagy jóvá vagy
              utasít el.
            </p>

            <h2>Miért marad emberközpontú?</h2>
            <p>
              A projekt legfontosabb minőség- és jogvédelmi kapuja a jogi, pénzügyi és
              tényellenőrzési felülvizsgálat, amely elválasztja a publikálható tényfeltáró anyagot
              a belső munkahipotézistől. A rendszer sem címében, sem tartalmában nem állíthatja,
              hogy valamely személy vagy szervezet korrupciót követett el, ha ezt jogerős hatósági
              vagy bírósági döntés nem állapította meg.
            </p>
          </div>

          <aside className="space-y-6">
            <Card>
              <h3 className="font-heading text-base font-bold text-ink">Kulcsadatok</h3>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between gap-4 border-b border-border-soft pb-2">
                  <dt className="text-text-muted">Tervezett időtartam</dt>
                  <dd className="font-semibold text-text">10 hónap</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-border-soft pb-2">
                  <dt className="text-text-muted">Feldolgozott ügyek</dt>
                  <dd className="font-semibold text-text">3</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-border-soft pb-2">
                  <dt className="text-text-muted">Tervezett pályázati konstrukció</dt>
                  <dd className="text-right font-semibold text-text">
                    EGT &amp; Norvég Civil Alap – Akciópályázat
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-text-muted">Programszintű hatás</dt>
                  <dd className="text-right font-semibold text-text">
                    Demokratikus értékek és jogállamiság
                  </dd>
                </div>
              </dl>
            </Card>
            <Card className="bg-maroon-50">
              <h3 className="font-heading text-base font-bold text-ink">
                Két különálló pályázat
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">
                Az AI Tényfeltáró Archívum a szervezet meglévő dokumentumvagyonára épülő,
                strukturált ügyfeldolgozó rendszere. Ez különbözik a szervezet másik, folyamatos,
                előretekintő önkormányzati dokumentumfigyelő kezdeményezésétől, amely külön
                projektként, külön weboldalon kerül bemutatásra.
              </p>
            </Card>
          </aside>
        </Container>
      </Section>

      <Section tone="alt">
        <Container>
          <H2>Célcsoportok</H2>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {audiences.map((a) => (
              <Card key={a.title}>
                <h3 className="font-heading text-base font-bold text-ink">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">{a.desc}</p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <H2>Projekttevékenységek áttekintése</H2>
          <p className="mt-3 max-w-2xl text-text-muted">
            A megvalósítás hét, egymásra épülő tevékenységi elemből áll (B1–B7).
          </p>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {activities.map((a) => (
              <Card key={a.code}>
                <span className="inline-flex items-center rounded-sm bg-ink px-2 py-0.5 font-mono-meta text-xs font-bold text-copper-100">
                  {a.code}
                </span>
                <h3 className="mt-3 font-heading text-base font-bold text-ink">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">{a.desc}</p>
              </Card>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <CTAButton href="/modszertan" variant="ghost">
              A teljes módszertan megismerése →
            </CTAButton>
            <CTAButton href="/ugyakta" variant="ghost">
              A demonstrációs ügyakta megtekintése →
            </CTAButton>
          </div>
        </Container>
      </Section>
    </>
  );
}
