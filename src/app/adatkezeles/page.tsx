import type { Metadata } from "next";
import Container from "@/components/Container";
import { DisclaimerBanner, PageHero, Section } from "@/components/ui";
import { orgPlaceholders } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Adatkezelési tájékoztató",
  description:
    "Az AI Tényfeltáró Archívum weboldal és a projekt keretében kezelt személyes adatok kezelésének tervezett elvei — jogi szakértői ellenőrzés alatt álló munkaváltozat.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Jogi tudnivalók"
        title="Adatkezelési tájékoztató"
        lead="Ez a dokumentum a tervezett adatkezelési elveket mutatja be. A végleges, jogilag ellenőrzött szöveg a projekt előkészítésének lezárásakor kerül közzétételre."
      />
      <Section>
        <Container className="max-w-3xl">
          <DisclaimerBanner tone="maroon">
            <strong>Munkaváltozat.</strong> Az alábbi tartalom nem minősül lezárt, jogi
            szakértő által auditált adatkezelési tájékoztatónak. A végleges szöveget a szervezet
            adatvédelmi felelőse és jogi tanácsadója hagyja jóvá a közzététel előtt.
          </DisclaimerBanner>

          <div className="prose-content mt-8">
            <h2>Adatkezelő</h2>
            <p>
              Adatkezelő: {orgPlaceholders.legalName}, székhely: {orgPlaceholders.address},
              adószám: {orgPlaceholders.taxId}. Kapcsolat: {orgPlaceholders.contactEmail}.
            </p>

            <h2>Milyen adatokat kezelünk?</h2>
            <p>
              A weboldalon keresztül önkéntesen megadott kapcsolattartási adatokat (név, e-mail
              cím, opcionálisan üzenet) kezeljük, amelyeket az érdeklődő a „Kapcsolódj be”
              űrlapon ad meg. Nem gyűjtünk indokolatlanul érzékeny adatot.
            </p>
            <p>
              A projekt keretében feldolgozott dokumentumok tartalmazhatnak a közügyekben
              hivatalos minőségükben eljáró személyekre vonatkozó adatokat. Ezek kezelésének
              részletes szabályait a{" "}
              <a href="/etika-jog-adatvedelem" className="text-maroon-700 underline underline-offset-2">
                Etika, jog és adatvédelem
              </a>{" "}
              oldal ismerteti.
            </p>

            <h2>Az adatkezelés célja és jogalapja</h2>
            <p>
              A kapcsolatfelvételi adatok kezelésének célja az érdeklődők, önkéntesek és
              szakértők megkeresésének megválaszolása. Jogalapja az érintett önkéntes
              hozzájárulása, amelyet az űrlap elküldésekor ad meg.
            </p>

            <h2>Adatmegőrzési idő</h2>
            <p>
              A kapcsolatfelvételi adatokat a kapcsolattartás céljának megvalósulásáig, de
              legfeljebb a hozzájárulás visszavonásáig kezeljük.
            </p>

            <h2>Az érintett jogai</h2>
            <p>
              Az érintett kérhet tájékoztatást, helyesbítést, törlést vagy az adatkezelés
              korlátozását, valamint tiltakozhat az adatkezelés ellen, és hozzájárulását
              bármikor visszavonhatja a {orgPlaceholders.contactEmail} címen.
            </p>

            <h2>Cookie-k</h2>
            <p>
              A weboldal sütikezelési gyakorlatát a{" "}
              <a href="/sutik" className="text-maroon-700 underline underline-offset-2">
                Sütikezelési tájékoztató
              </a>{" "}
              ismerteti.
            </p>
          </div>
        </Container>
      </Section>
    </>
  );
}
