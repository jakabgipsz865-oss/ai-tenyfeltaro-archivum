import type { Metadata } from "next";
import Container from "@/components/Container";
import { Card, PageHero, Section } from "@/components/ui";
import { orgPlaceholders } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Hibajelzés és helyreigazítás",
  description:
    "Hogyan jelezhetsz hibát vagy pontatlanságot az AI Tényfeltáró Archívum weboldal tartalmában, és hogyan zajlik a helyreigazítás folyamata.",
};

const steps = [
  { title: "1. Jelzés beküldése", desc: "Írj a technikai hibabejelentési e-mail-címre, vagy jelentkezz be a Kapcsolódj be oldal űrlapján, és jelöld meg, mely tartalomra vonatkozik az észrevételed." },
  { title: "2. Naplózás és kivizsgálás", desc: "A bejelentést rögzítjük, és a jogi és tényellenőrző munkatárs összeveti az érintett tartalmat az eredeti forrásdokumentummal." },
  { title: "3. Döntés", desc: "Ha a jelzés megalapozott, a tartalmat javítjuk, kiegészítjük vagy — ha szükséges — eltávolítjuk. Ha nem, a bejelentőnek indoklással válaszolunk." },
  { title: "4. Helyreigazítás közzététele", desc: "A módosítás tényét, arányos mértékben, nyilvánosan is jelezzük az érintett tartalomnál, a változásnaplóban rögzítve." },
];

export default function ErrorReportingPage() {
  return (
    <>
      <PageHero
        eyebrow="Jogi tudnivalók"
        title="Hibajelzés és helyreigazítás"
        lead="Ha pontatlanságot, elavult információt vagy technikai hibát találsz a weboldalon, kérjük, jelezd — minden bejelentést kivizsgálunk."
      />
      <Section>
        <Container>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {steps.map((s) => (
              <Card key={s.title}>
                <h2 className="font-heading text-base font-bold text-ink">{s.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">{s.desc}</p>
              </Card>
            ))}
          </div>

          <div className="mt-10 rounded-sm border border-border-soft bg-paper-alt p-6">
            <h2 className="font-heading text-base font-bold text-ink">Elérhetőségek</h2>
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-text-muted">Technikai hibabejelentés</dt>
                <dd className="font-semibold text-text">{orgPlaceholders.techContactEmail}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-text-muted">Tartalmi helyreigazítási kérelem</dt>
                <dd className="font-semibold text-text">{orgPlaceholders.contactEmail}</dd>
              </div>
            </dl>
          </div>
        </Container>
      </Section>
    </>
  );
}
