import type { Metadata } from "next";
import Container from "@/components/Container";
import { Card, DisclaimerBanner, PageHero, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Etika, jog és adatvédelem",
  description:
    "Forrásellenőrzés, adatminimalizálás, érintetti válaszadás, helyreigazítás, jogi előszűrés és a korrupciós minősítés tilalma — az AI Tényfeltáró Archívum etikai és jogi keretei.",
};

const topics = [
  {
    title: "Forrásellenőrzés",
    body: "Minden dokumentumhoz rögzítjük, hogy nyilvános forrásból, hivatalos megküldésből, eljárási iratként vagy más jogcímen került a szervezethez. Kétes hitelességű irat nem kerül publikálásra.",
  },
  {
    title: "Személyes adatok minimalizálása",
    body: "Személyes adat csak akkor jelenik meg, ha a közérdekű célhoz feltétlenül szükséges és jogilag indokolható. A nem szükséges adatot kitakarjuk vagy nem publikáljuk.",
  },
  {
    title: "Érzékeny adatok kezelése",
    body: "A nem nyilvános vagy személyes adatot tartalmazó nyers dokumentum csak titkosított, EU-ban kezelt környezetbe kerül. Külső nyelvi modellhez kizárólag anonimizált vagy nyilvános részlet továbbítható.",
  },
  {
    title: "Nyilvános és belső dokumentumok elkülönítése",
    body: "A nyers archívum és a nyilvános változat szigorúan elkülönül. A nyers irat nem automatikusan publikálható; külön, kitakart vagy hivatkozott nyilvános verzió készül.",
  },
  {
    title: "Érintetti válaszadási jog",
    body: "A lényeges állítással érintett intézmény vagy személy előzetes, dokumentált megkeresést és ésszerű válaszadási határidőt kap, mielőtt bármi publikálásra kerülne.",
  },
  {
    title: "Helyreigazítás",
    body: "Ha egy publikált állítás pontatlannak bizonyul, azt javítjuk, és a korrekció tényét — arányos mértékben — nyilvánosan is jelezzük.",
  },
  {
    title: "Hibajelzés",
    body: "Bárki jelezhet hibát egy publikált tartalommal kapcsolatban. A bejelentést naplózzuk és kivizsgáljuk.",
  },
  {
    title: "Jogi előszűrés",
    body: "Minden nyilvánosságra kerülő állítás jogi minősítésen esik át: közérdek, személyes adat, üzleti titok, személyiségi jog, ártatlanság vélelme, folyamatban lévő eljárás szempontjából.",
  },
  {
    title: "Pénzügyi szakértői ellenőrzés",
    body: "A releváns szerződéseket, összegeket és teljesítéseket külső pénzügyi/számviteli szakértő is ellenőrzi, mielőtt az állítás nyilvánosságra kerülhetne.",
  },
  {
    title: "Az AI korlátai",
    body: "Az AI nem állapíthat meg korrupciót vagy bűncselekményt, és nem dönthet a publikálásról emberi jóváhagyás nélkül. Kizárólag rendszerez és ellenőrzési kérdéseket generál.",
  },
  {
    title: "Publikálási döntések",
    body: "A publikálásról a projektvezető és a jogi ellenőr közösen dönt. A jogi ellenőrt minden, személyt vagy szervezetet érintő érzékeny publikációnál vétójog illeti meg.",
  },
  {
    title: "Dokumentumverziók és forrásmegőrzés",
    body: "Az azonos vagy módosított iratok verzióit nyomon követjük, hogy a későbbi változat ne keveredjen a korábbival. A forrás-pillanatkép megőrzi a hivatkozás visszakereshetőségét.",
  },
  {
    title: "Összeférhetetlenség",
    body: "Az ügyhöz személyesen, gazdaságilag vagy jogvitában érintett projektcsapattag szerepét külön deklarálni és korlátozni kell.",
  },
  {
    title: "Pártpolitikai függetlenség",
    body: "A projekt pártoktól, közhatalmi és gazdasági szervezetektől szervezetileg és működésében független. A kommunikáció nem szenzációhajhász, nem vádló és nem pártpolitikai.",
  },
];

export default function EthicsPage() {
  return (
    <>
      <PageHero
        eyebrow="Etika, jog és adatvédelem"
        title="A projekt legfontosabb minőség- és jogvédelmi rétege"
        lead="Ezek az elvek választják el a publikálható, forrásalapú tényfeltárást a belső munkahipotézistől."
      />
      <Section>
        <Container>
          <div className="rounded-sm border-2 border-maroon-100 bg-maroon-50 p-6 sm:p-8">
            <p className="font-heading text-lg font-bold text-maroon-700 sm:text-xl">
              Korrupciós minősítés tilalma: jogerős hatósági vagy bírósági megállapítás
              hiányában nem lehet tényként korrupciót állítani.
            </p>
          </div>
        </Container>
      </Section>
      <Section tone="alt">
        <Container>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {topics.map((t) => (
              <Card key={t.title}>
                <h2 className="font-heading text-base font-bold text-ink">{t.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">{t.body}</p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="max-w-2xl">
            <DisclaimerBanner>
              A jelen oldalon bemutatott alapelvek a projekt tervezési állapotát tükrözik. A
              végleges, szakértők által ellenőrzött jogi és etikai szabályzatok a projekt
              megvalósítása során kerülnek közzétételre.
            </DisclaimerBanner>
          </div>
        </Container>
      </Section>
    </>
  );
}
