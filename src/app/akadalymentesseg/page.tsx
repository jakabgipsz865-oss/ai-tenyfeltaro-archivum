import type { Metadata } from "next";
import Container from "@/components/Container";
import { DisclaimerBanner, PageHero, Section } from "@/components/ui";
import { orgPlaceholders } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Akadálymentességi nyilatkozat",
  description:
    "Az AI Tényfeltáró Archívum weboldal akadálymentességi célkitűzései a WCAG 2.2 AA szint alapján, valamint a visszajelzési lehetőségek.",
};

export default function AccessibilityPage() {
  return (
    <>
      <PageHero
        eyebrow="Jogi tudnivalók"
        title="Akadálymentességi nyilatkozat"
        lead="A weboldal célja a WCAG 2.2 AA szintű megfelelés. Ez a nyilatkozat a tervezési célkitűzéseket mutatja be — teljes körű, független akadálymentességi audit még nem történt."
      />
      <Section>
        <Container className="max-w-3xl">
          <DisclaimerBanner tone="maroon">
            A weboldal fejlesztése során törekedtünk az akadálymentességi alapelvek betartására,
            de ez a nyilatkozat nem helyettesíti a független, teljes körű akadálymentességi
            auditot.
          </DisclaimerBanner>
          <div className="prose-content mt-8">
            <h2>Célkitűzések</h2>
            <ul>
              <li>Megfelelő színkontraszt a szöveg és a háttér között.</li>
              <li>Teljes billentyűzetes használhatóság, látható fókuszjelzéssel.</li>
              <li>Helyes, logikus címsorhierarchia és szemantikus HTML-szerkezet.</li>
              <li>A kapcsolati gráf minden fontos információja listanézetben is elérhető.</li>
              <li>Az idővonal és az állítás–forrás mátrix szöveges, olvasható formában is elérhető.</li>
              <li>A státuszok nem kizárólag színnel vannak jelölve, hanem szöveges címkével is.</li>
              <li>200%-os nagyításnál is használható, vízszintes görgetés nélküli elrendezés.</li>
              <li>A csökkentett mozgást kérő rendszerbeállítás tiszteletben tartása.</li>
            </ul>
            <h2>Ismert korlátok</h2>
            <p>
              A weboldal folyamatosan fejlődik. Előfordulhatnak olyan részletek, amelyek még nem
              felelnek meg maradéktalanul a WCAG 2.2 AA szintnek — ezekről visszajelzést örömmel
              fogadunk.
            </p>
            <h2>Visszajelzés</h2>
            <p>
              Ha akadálymentességi problémát tapasztalsz, kérjük, jelezd a{" "}
              <a href="/hibajelzes" className="text-maroon-700 underline underline-offset-2">
                Hibajelzés és helyreigazítás
              </a>{" "}
              oldalon vagy a {orgPlaceholders.techContactEmail} címen.
            </p>
          </div>
        </Container>
      </Section>
    </>
  );
}
