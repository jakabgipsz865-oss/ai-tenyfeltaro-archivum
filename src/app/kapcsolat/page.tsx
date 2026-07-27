import type { Metadata } from "next";
import Container from "@/components/Container";
import { Card, DisclaimerBanner, H2, PageHero, Section } from "@/components/ui";
import { orgPlaceholders } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Kapcsolat",
  description:
    "Az AI Tényfeltáró Archívum projektet megvalósító szervezet elérhetőségei, kapcsolattartója, sajtókapcsolata és a technikai hibabejelentés lehetőségei.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Kapcsolat"
        title="Szervezeti háttér és elérhetőségek"
        lead="Az alábbi adatok egy része a projekt előkészítési szakaszában placeholderként szerepel — véglegesítésük a szervezet hiteles nyilvántartási adatai alapján történik a beadás előtt."
      />
      <Section>
        <Container className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <Card>
            <h2 className="font-heading text-lg font-bold text-ink">
              Megvalósító szervezet
            </h2>
            <dl className="mt-4 space-y-3 text-sm">
              <Row label="Szervezet neve" value={orgPlaceholders.legalName} />
              <Row label="Munkacím (ellenőrzés alatt)" value={orgPlaceholders.workingName} />
              <Row label="Székhely" value={orgPlaceholders.address} />
              <Row label="Adószám" value={orgPlaceholders.taxId} />
              <Row label="Bírósági nyilvántartási szám" value={orgPlaceholders.registryNumber} />
            </dl>
          </Card>

          <Card>
            <h2 className="font-heading text-lg font-bold text-ink">Kapcsolattartó</h2>
            <dl className="mt-4 space-y-3 text-sm">
              <Row label="Név" value={orgPlaceholders.contactPersonName} />
              <Row label="Általános e-mail" value={orgPlaceholders.contactEmail} />
              <Row label="Sajtókapcsolat" value={orgPlaceholders.pressContactEmail} />
              <Row label="Technikai hibabejelentés" value={orgPlaceholders.techContactEmail} />
              <Row label="Közösségi oldalak" value={orgPlaceholders.socialLinks} />
            </dl>
          </Card>
        </Container>
      </Section>

      <Section tone="alt">
        <Container>
          <H2>Projektpartnerek</H2>
          <p className="mt-4 max-w-2xl text-text-muted">
            A projekt jelenleg nem tüntet fel megerősített projektpartnert. Amennyiben a
            megvalósítás során hivatalos partnerség jön létre, azt itt, dokumentált formában
            tesszük közzé.
          </p>
          <div className="mt-6 max-w-2xl">
            <DisclaimerBanner>
              Ne tekintsd a fenti adatokat véglegesnek: a szervezeti és kapcsolattartási
              információk a pályázat előkészítési szakaszában vannak, és a beadás előtt kerülnek
              hiteles nyilvántartási adatokkal véglegesítésre.
            </DisclaimerBanner>
          </div>
        </Container>
      </Section>
    </>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5 border-b border-border-soft pb-2 sm:flex-row sm:items-baseline sm:justify-between">
      <dt className="text-text-muted">{label}</dt>
      <dd className="font-medium text-text sm:text-right">{value}</dd>
    </div>
  );
}
