import type { Metadata } from "next";
import Container from "@/components/Container";
import { CTAButton, H2, PageHero, ProcessStep, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Módszertan",
  description:
    "Az AI Tényfeltáró Archívum 16 lépéses dokumentumfeldolgozási módszertana: az átvételtől az archiválásig, minden lépésnél elválasztva az automatikus és az emberi döntést.",
};

const steps = [
  {
    title: "1. Dokumentumok átvétele és előzetes leltára",
    automated: "Fájlazonosító generálása, alapszintű formátum- és olvashatósági ellenőrzés.",
    human: "A dokumentumelemző rögzíti az átvétel körülményeit és a jogcímet.",
    publish: "Az ügycsoportok és dokumentumtípusok általános, személyes adatot nem tartalmazó statisztikája.",
    internal: "A nyers fájlok és az átvételi részletek.",
    control: "Jogcímvizsgálat: milyen alapon került a dokumentum a szervezethez.",
  },
  {
    title: "2. Forrás és eredet rögzítése",
    automated: "Fájllenyomat (hash), időbélyeg és metaadat-mezők automatikus kitöltése.",
    human: "A dokumentumelemző ellenőrzi és kiegészíti a forrás pontos leírását.",
    publish: "A forrás típusa és — ha jogszerű — az eredet megjelölése.",
    internal: "A forrás részletes, esetlegesen érzékeny körülményei.",
    control: "Forrás-hitelesség előzetes véleményezése.",
  },
  {
    title: "3. Dokumentumhitelesség előzetes ellenőrzése",
    automated: "Duplikáció- és verziószűrés, formai konzisztencia-ellenőrzés.",
    human: "A dokumentumelemző dönt a hiteles verzióról vitás esetben.",
    publish: "A hiteles, végleges dokumentumverzió hivatkozása.",
    internal: "A korábbi, felülírt verziók és az eltérések napló.",
    control: "Kétes hitelességű irat kizárása a további feldolgozásból.",
  },
  {
    title: "4. Digitalizálás és OCR",
    automated: "Szövegfelismerés, szövegtisztítás, olvashatósági pontszám számítása.",
    human: "Alacsony pontszámú iratok kézi ellenőrzése és javítása.",
    publish: "Semmi — technikai előkészítő lépés.",
    internal: "A nyers OCR-szöveg, amíg emberi ellenőrzésen át nem esik.",
    control: "Minőségi küszöb alatti dokumentumok újraszkennelése.",
  },
  {
    title: "5. Személyes és érzékeny adatok kezelése",
    automated: "Lehetséges személyes adatot tartalmazó mezők előzetes megjelölése.",
    human: "A jogi és adatvédelmi ellenőr dönt a szükségességről és arányosságról.",
    publish: "Csak a közérdekű célhoz feltétlenül szükséges, jogszerűen kezelhető adat.",
    internal: "Minden, a közérdekű célhoz nem szükséges személyes adat.",
    control: "Adatvédelmi jogalap és arányossági teszt minden érzékeny adatnál.",
  },
  {
    title: "6. AI-alapú adatkinyerés",
    automated: "Entitáskinyerés: nevek, szervezetek, összegek, dátumok azonosítása a szövegből.",
    human: "Mintavételes emberi ellenőrzés a kinyerési pontosságról.",
    publish: "Semmi — ez a bizonyítékgráf nyers alapja, önmagában nem publikus.",
    internal: "A modell nyers kimenete és megbízhatósági pontszáma.",
    control: "Modellhiba-napló vezetése, névazonossági kockázat figyelése.",
  },
  {
    title: "7. Szereplők, összegek, döntések és dátumok felismerése",
    automated: "A kinyert entitások összekapcsolása dokumentum- és ügyszinten.",
    human: "A dokumentumelemző jóváhagyja vagy elutasítja az egyes kapcsolatokat.",
    publish: "Csak az emberi jóváhagyáson átesett, forráshoz kötött entitáskapcsolatok.",
    internal: "A jóvá nem hagyott, kétséges kapcsolatjavaslatok.",
    control: "Kritikus (személyt érintő) kapcsolatoknál kétfős jóváhagyás.",
  },
  {
    title: "8. Dokumentumkapcsolatok feltárása",
    automated: "A rendszer javaslatot tesz a bizonyítékgráf éleire és azok típusára.",
    human: "Jogi és tényellenőrző véglegesíti a kapcsolat típusát és feliratát.",
    publish: "A jóváhagyott, forráshivatkozással ellátott kapcsolatok.",
    internal: "Az el nem fogadott javaslatok és azok indoklása.",
    control: "Minden nyilvános kapcsolatnak legalább egy elsődleges dokumentumhivatkozása legyen.",
  },
  {
    title: "9. Idővonal előkészítése",
    automated: "Dokumentumdátumok és hivatkozások alapján javasolt eseménysor összeállítása.",
    human: "A dokumentumelemző jóváhagyja az eseménysort és a bizonyossági címkéket.",
    publish: "A jóváhagyott, forráshoz kötött idővonal.",
    internal: "A javasolt, még nem jóváhagyott eseménysor-verziók.",
    control: "Dátumellentmondás esetén nyitott kérdésként jelölés automatikus publikálás helyett.",
  },
  {
    title: "10. Állítás–forrás párok létrehozása",
    automated: "Minden lehetséges állítás kigyűjtése a szöveges tartalomból, forrásjelöléssel.",
    human: "A jogi és tényellenőrző rangsorolja és minősíti az állításokat.",
    publish: "A forráshoz kötött, minősített állítások az állítás–forrás mátrixban.",
    internal: "A forrás nélküli vagy ellenőrizetlen állítások.",
    control: "Állítástípusonkénti jogi minősítés: tény, hatósági megállapítás, érintetti állítás stb.",
  },
  {
    title: "11. Emberi tényellenőrzés",
    automated: "Semmi — ez a lépés kizárólag emberi munka.",
    human: "A jogi és tényellenőrző minden állítást összevet az elsődleges dokumentummal.",
    publish: "Csak a tényellenőrzésen átesett tartalom kerülhet a következő lépésbe.",
    internal: "A tényellenőrzési jegyzetek és a szakértői dissent, ha van.",
    control: "Négy szem elv: legalább két szakértő látja a kritikus állításokat.",
  },
  {
    title: "12. Jogi és pénzügyi előszűrés",
    automated: "Semmi — jogi és pénzügyi mérlegelést igényel.",
    human: "A jogi ellenőr és a külső pénzügyi szakértő írásos véleményt ad.",
    publish: "Csak a jogi és pénzügyi jóváhagyást kapott tartalom.",
    internal: "A jogi aggályos vagy pénzügyileg alá nem támasztott tervezetek.",
    control: "Vétójog: kritikus jogi aggály esetén az állítás nem publikálható.",
  },
  {
    title: "13. Érintetti válasz bekérése",
    automated: "Megkeresési sablon előkészítése a releváns állításokból.",
    human: "A jogi ellenőr és a projektvezető kezeli a megkeresést és a válaszadási határidőt.",
    publish: "A beérkezett válasz vagy a válasz hiányának ténye — bűnösség sugalmazása nélkül.",
    internal: "A megkeresés egyeztetési részletei.",
    control: "Ésszerű, dokumentált határidő biztosítása minden érintettnek.",
  },
  {
    title: "14. Publikálási döntés",
    automated: "Semmi — kizárólag emberi jóváhagyással kerülhet sor publikálásra.",
    human: "A projektvezető és a jogi ellenőr közösen dönt a publikálásról.",
    publish: "A jóváhagyott ügyakta-tartalom, forrásokkal és bizonyossági címkékkel.",
    internal: "Minden, publikálásra még nem jóváhagyott tartalom.",
    control: "Végső jogi és szakmai jóváhagyás minden nyilvános elemhez.",
  },
  {
    title: "15. Helyresbítés és frissítés",
    automated: "Hibajelzések és új dokumentumok automatikus összevetése a publikált tartalommal.",
    human: "A jogi ellenőr dönt a helyesbítés szükségességéről és módjáról.",
    publish: "A javított tartalom és a helyesbítés ténye, dátummal.",
    internal: "A hibajelzés részletei, ha személyes adatot tartalmaz.",
    control: "Minden helyesbítés naplózott és nyomon követhető.",
  },
  {
    title: "16. Archiválás és verziókövetés",
    automated: "Verziótörténet automatikus mentése, biztonsági mentés ütemezése.",
    human: "A projektvezető dönt a megőrzési és törlési szabályok alkalmazásáról.",
    publish: "A nyilvános tartalom tervezetten legalább 24 hónapig elérhető verziótörténettel.",
    internal: "Az érzékeny nyers archívum, külön biztonsági és törlési szabályzat szerint.",
    control: "Rendszeres hozzáférési napló-felülvizsgálat.",
  },
];

export default function MethodologyPage() {
  return (
    <>
      <PageHero
        eyebrow="Módszertan"
        title="16 lépés az átvételtől az archiválásig"
        lead="Minden lépésnél pontosan látszik, mi történik automatikusan, mi emberi döntéssel, mi kerülhet nyilvánosságra, mi marad belső használatú, és milyen ellenőrzés szükséges."
      />
      <Section>
        <Container>
          <div className="rounded-sm border-2 border-maroon-100 bg-maroon-50 p-6 sm:p-8">
            <p className="font-heading text-lg font-bold text-maroon-700 sm:text-xl">
              „A projekt sem címében, sem tartalmában nem állíthatja, hogy valamely személy vagy
              szervezet korrupciót követett el, ha ezt jogerős hatósági vagy bírósági döntés nem
              állapította meg.”
            </p>
          </div>
        </Container>
      </Section>
      <Section tone="alt">
        <Container>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {steps.map((s) => (
              <ProcessStep key={s.title} index={Number(s.title.split(".")[0])} {...s} />
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-4">
            <CTAButton href="/etika-jog-adatvedelem" variant="primary">
              Etika, jog és adatvédelem részletesen
            </CTAButton>
            <CTAButton href="/ugyakta" variant="secondary">
              A folyamat eredménye: a demonstrációs ügyakta
            </CTAButton>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <H2>Mit állíthat az AI, és mit nem?</H2>
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-sm border border-verified-100 bg-verified-50 p-6">
              <h3 className="font-heading text-lg font-bold text-verified-700">
                Amit az AI tehet
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-text-muted">
                <li>• Szövegfelismerés, duplikáció- és verziófelismerés.</li>
                <li>• Szereplők, szervezetek, összegek, dátumok kinyerése.</li>
                <li>• Idővonal- és bizonyítékgráf-javaslat készítése.</li>
                <li>• Ellentmondások (eltérő összeg, dátum, kedvezményezett) jelzése.</li>
                <li>• Ellenőrzési kérdések generálása.</li>
              </ul>
            </div>
            <div className="rounded-sm border border-maroon-100 bg-maroon-50 p-6">
              <h3 className="font-heading text-lg font-bold text-maroon-700">
                Amit az AI nem tehet
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-text-muted">
                <li>• Nem állapíthat meg korrupciót vagy bűncselekményt.</li>
                <li>• Nem dönthet a publikálásról emberi jóváhagyás nélkül.</li>
                <li>• Nem minősítheti jogilag egyetlen dokumentumot vagy szereplőt sem.</li>
                <li>• Nem hozhat automatikus döntést érintetti válasz nélkül.</li>
                <li>• Nem kezelhet érzékeny nyers adatot jogi/technikai garancia nélkül.</li>
              </ul>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
