import type { Metadata } from "next";
import Container from "@/components/Container";
import { FAQItem, PageHero, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Gyakori kérdések",
  description:
    "Válaszok az AI Tényfeltáró Archívum céljával, módszertanával, az AI szerepével, az ügyaktákkal és az adatvédelemmel kapcsolatos leggyakoribb kérdésekre.",
};

const faqs: { q: string; a: string }[] = [
  {
    q: "Mi az AI Tényfeltáró Archívum?",
    a: "Mesterséges intelligenciával támogatott civil dokumentumfeldolgozó és ügyarchiváló rendszer, amely a szervezet meglévő dokumentumvagyonát alakítja ellenőrzött, forrásalapú ügyaktákká.",
  },
  {
    q: "Miben különbözik az AI KözpénzŐrtől?",
    a: "Az AI KözpénzŐr új, folyamatosan keletkező önkormányzati dokumentumok civil ellenőrzésére szolgál. Az AI Tényfeltáró Archívum ezzel szemben már meglévő, valós ügyekhez kapcsolódó dokumentumállományt dolgoz fel, ügyaktákat, idővonalakat és kapcsolati hálókat állít össze. A két projekt külön weboldal, külön pályázat.",
  },
  {
    q: "Az AI eldönti, hogy valaki bűnös-e?",
    a: "Nem. Az AI nem tesz korrupciós vagy büntetőjogi megállapítást — kizárólag rendszerezi az anyagot és ellenőrzési kérdéseket generál. Jogerős hatósági vagy bírósági döntés hiányában az oldal senkit nem nyilváníthat korruptnak.",
  },
  {
    q: "Milyen dokumentumokat dolgoz fel?",
    a: "A szervezet birtokában lévő, közpénzek, közvagyon, önkormányzati támogatások, szerződések vagy hatósági eljárások szempontjából releváns dokumentumokat: határozatokat, szerződéseket, jegyzőkönyveket, adatigénylési válaszokat és szakértői anyagokat.",
  },
  {
    q: "Honnan származnak a dokumentumok?",
    a: "A szervezet korábbi közérdekű adatigénylései, hivatalos megkeresései, eljárási iratai és nyilvános tájékoztatási tevékenysége során összegyűjtött, jogszerűen birtokolt dokumentumokból.",
  },
  {
    q: "Hogyan ellenőrzik az eredetiségüket?",
    a: "Minden dokumentumhoz rögzítjük a forrást, a fájllenyomatot (hash) és a hozzáférési jogcímet. Duplikáció- és verziófelismerés választja szét a hiteles, végleges verziót a korábbiaktól.",
  },
  {
    q: "Mi az ügyakta?",
    a: "Egy adott ügy minden feldolgozott dokumentumát, idővonalát, kapcsolati gráfját, állítás–forrás mátrixát, nyitott kérdéseit és érintetti válaszait egy helyen bemutató, standardizált oldal.",
  },
  {
    q: "Mi az állítás–forrás mátrix?",
    a: "Egy táblázatos nézet, amely minden lényeges állítást összekapcsol a forrásdokumentumával, a kibocsátóval, a dátummal, az ellenőrzési státusszal és — ha van — az érintetti válasszal.",
  },
  {
    q: "Mit jelent az AI-flag?",
    a: "Az AI-flag azt jelzi, hogy a rendszer két vagy több dokumentum között ellenőrzendő összefüggést vagy eltérést talált. A flag nem bizonyíték és nem bűnösségi megállapítás — kizárólag emberi ellenőrzésre hívja fel a figyelmet.",
  },
  {
    q: "Ki ellenőrzi az AI eredményeit?",
    a: "A dokumentumelemző, a jogi és tényellenőrző, valamint szükség esetén külső pénzügyi szakértő. Kritikus, személyt érintő kapcsolatoknál kétfős jóváhagyás szükséges.",
  },
  {
    q: "Hogyan jelenik meg az érintett válasza?",
    a: "Az érintett intézmény vagy személy dokumentált megkeresést és ésszerű határidőt kap. A válasz — vagy annak hiánya — a dokumentált ténytől és a civil értelmezéstől elkülönítve, teljes terjedelmében megjelenik.",
  },
  {
    q: "Lehet-e helyreigazítást kérni?",
    a: "Igen. Ha egy publikált állítás pontatlannak bizonyul, azt javítjuk, és a korrekció tényét nyilvánosan is jelezzük.",
  },
  {
    q: "Hogyan védik a személyes adatokat?",
    a: "A személyes adatok kezelése minimalizált: csak a közérdekű célhoz feltétlenül szükséges adat jelenik meg. Az érzékeny nyers dokumentumok titkosított, EU-ban kezelt környezetben maradnak.",
  },
  {
    q: "Közzétesznek-e nem nyilvános iratokat?",
    a: "Nem. A nyers és a nyilvános archívum szigorúan elkülönül. Csak jogszerűen közzétehető, szükség esetén kitakart vagy hivatkozott verzió kerül nyilvánosságra.",
  },
  {
    q: "Hogyan lehet ügyet vagy dokumentumot javasolni?",
    a: "A Kapcsolódj be oldal érdeklődési űrlapján keresztül. Minden javasolt ügy a szervezet saját jogcímvizsgálati és kiválasztási folyamatán megy át — nem publikálható automatikusan.",
  },
  {
    q: "Mikor kerülhet fel egy valós ügy?",
    a: "Csak akkor, ha rendelkezésre áll elegendő elsődleges dokumentum, a jogi és pénzügyi előszűrés lezajlott, az érintettek válaszadási lehetőséget kaptak, és a publikálást a projektvezető és a jogi ellenőr közösen jóváhagyta.",
  },
  {
    q: "Mi történik, ha egy állítás nem igazolható?",
    a: "Az állítás nyitott kérdésként kerül feltüntetésre — nem publikálható tényként vagy vádként, amíg forrás nem támasztja alá.",
  },
  {
    q: "Hogyan kezelik a lezárt hatósági eljárásokat?",
    a: "A hatósági vagy bírósági eljárás kimenetelét — ideértve az eljárás megszüntetését is — ugyanolyan láthatóan közöljük, mint az eljárás megindításának tényét.",
  },
];

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="Gyakori kérdések"
        title="Amit a leggyakrabban kérdeznek"
        lead="Ha nem találod a válaszod, írj nekünk a Kapcsolat oldalon található elérhetőségeken."
      />
      <Section>
        <Container>
          <div className="mx-auto max-w-3xl space-y-4">
            {faqs.map((f) => (
              <FAQItem key={f.q} q={f.q} a={f.a} />
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
