import type { Metadata } from "next";
import Container from "@/components/Container";
import ContactForm from "@/components/ContactForm";
import { Card, H2, PageHero, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Kapcsolódj be",
  description:
    "Csatlakozz az AI Tényfeltáró Archívum projekthez dokumentumrendszerezőként, tényellenőrzőként, jogi vagy pénzügyi szakértőként, illetve civil partnerként.",
};

const ways = [
  { title: "Dokumentumok rendszerezése", desc: "Segítesz a leltározásban, metaadatolásban és a duplikációk azonosításában." },
  { title: "OCR-ellenőrzés", desc: "Ellenőrződ a szövegfelismerés pontosságát a nehezen olvasható iratoknál." },
  { title: "Tényellenőrzés", desc: "Összeveted az AI által javasolt állításokat az elsődleges dokumentumokkal." },
  { title: "Pénzügyi elemzés", desc: "Szakmai észrevételt adsz szerződések, számlák és pénzügyi állítások ellenőrzéséhez." },
  { title: "Jogi szakértelem", desc: "Segítesz a publikálhatóság, a személyiségi jog és az adatvédelem kérdéseiben." },
  { title: "Adatvizualizáció", desc: "Idővonalak, gráfok és kártyanézetek tervezésében és fejlesztésében veszel részt." },
];

export default function GetInvolvedPage() {
  return (
    <>
      <PageHero
        eyebrow="Kapcsolódj be"
        title="A felelős tényfeltárás közös munka"
        lead="Akár dokumentumrendszerezőként, akár jogi vagy pénzügyi szakértőként — több módon lehetsz az AI Tényfeltáró Archívum része."
      />

      <Section>
        <Container>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ways.map((w) => (
              <Card key={w.title}>
                <h3 className="font-heading text-base font-bold text-ink">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">{w.desc}</p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="alt">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <H2>Érdeklődési űrlap</H2>
            <p className="mt-4 text-text-muted">
              Töltsd ki az űrlapot, és jelezd, hogyan szeretnél bekapcsolódni. Csak a
              kapcsolatfelvételhez szükséges adatokat kérjük.
            </p>
            <p className="mt-4 text-sm text-text-muted">
              Az adataidat a{" "}
              <a href="/adatkezeles" className="text-maroon-700 underline underline-offset-2">
                adatkezelési tájékoztatóban
              </a>{" "}
              leírtak szerint kezeljük.
            </p>
          </div>
          <div className="rounded-sm border border-border-soft bg-white p-6 sm:p-8">
            <ContactForm />
          </div>
        </Container>
      </Section>
    </>
  );
}
