import type { Metadata } from "next";
import Container from "@/components/Container";
import ArchiveClient from "@/components/archive/ArchiveClient";
import { DisclaimerBanner, PageHero, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Forrásarchívum",
  description:
    "Dokumentumközpontú, szűrhető fiktív archívumnézet: dokumentumtípus, kibocsátó, dátum, ügy és feldolgozási státusz szerint.",
};

export default function ArchivePage() {
  return (
    <>
      <PageHero
        eyebrow="Forrásarchívum"
        title="Dokumentumközpontú, szűrhető nézet"
        lead="A feldolgozott dokumentumok kereshető, szűrhető listája — típus, kibocsátó, dátum, ügy és feldolgozási státusz szerint."
      />
      <Section>
        <Container>
          <DisclaimerBanner>
            <strong>A bemutatott dokumentumok fiktív, demonstrációs adatok.</strong> A
            szervezetek, kibocsátók és dátumok kitaláltak — nem vonatkoznak valós ügyre. A
            demó a majdani, valódi és ellenőrzött dokumentumokkal működő forrásarchívum
            kialakítását szemlélteti. Az érzékeny vagy nem nyilvános dokumentumok itt sosem
            jelennek meg.
          </DisclaimerBanner>
          <div className="mt-10">
            <ArchiveClient />
          </div>
        </Container>
      </Section>
    </>
  );
}
