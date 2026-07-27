import type { Metadata } from "next";
import Container from "@/components/Container";
import { DisclaimerBanner, PageHero, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Sütikezelési tájékoztató",
  description:
    "Az AI Tényfeltáró Archívum weboldalon alkalmazott sütik (cookie-k) köre és célja — alapértelmezetten nem tölt be követő vagy marketing sütit.",
};

export default function CookiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Jogi tudnivalók"
        title="Sütikezelési tájékoztató"
        lead="A weboldal jelenlegi állapotában nem használ analitikai vagy marketing célú sütit."
      />
      <Section>
        <Container className="max-w-3xl">
          <DisclaimerBanner tone="maroon">
            Munkaváltozat — a végleges szöveget a szervezet adatvédelmi felelőse hagyja jóvá.
          </DisclaimerBanner>
          <div className="prose-content mt-8">
            <h2>Milyen sütiket használ a weboldal jelenleg?</h2>
            <p>
              A weboldal működéséhez jelenleg kizárólag a böngésző alapfunkcióihoz szükséges,
              feltétlenül szükséges beállításokat használjuk (pl. a mobilmenü nyitott/zárt
              állapota kliensoldalon, süti nélkül). Nem alkalmazunk hirdetési vagy
              felhasználókövető sütit.
            </p>
            <h2>Jövőbeli, opcionális analitika</h2>
            <p>
              Amennyiben a projekt privacy-friendly, cookie nélküli vagy minimális adatkezelésű
              látogatottságmérést vezet be, azt kizárólag anonimizált, kikapcsolható és
              környezeti változóval konfigurálható formában tesszük.
            </p>
            <h2>Böngésző-beállítások</h2>
            <p>
              A legtöbb böngésző lehetőséget ad a sütik letiltására vagy törlésére a
              beállításokban. Mivel a weboldal alapfunkciói nem támaszkodnak követő sütire, a
              letiltás nem korlátozza a tartalom elérhetőségét.
            </p>
          </div>
        </Container>
      </Section>
    </>
  );
}
