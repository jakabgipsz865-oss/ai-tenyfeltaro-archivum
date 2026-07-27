import type { Metadata } from "next";
import Container from "@/components/Container";
import { DisclaimerBanner, PageHero, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Jogi nyilatkozat",
  description:
    "Az AI Tényfeltáró Archívum weboldal tartalmának jogi jellegéről, felelősségi korlátairól és az AI-jelzések státuszáról szóló nyilatkozat.",
};

export default function LegalNoticePage() {
  return (
    <>
      <PageHero
        eyebrow="Jogi tudnivalók"
        title="Jogi nyilatkozat"
        lead="Ez a nyilatkozat összefoglalja, hogyan kell értelmezni a weboldalon megjelenő tartalmakat, és milyen felelősségi korlátok vonatkoznak rájuk."
      />
      <Section>
        <Container className="max-w-3xl">
          <DisclaimerBanner tone="maroon">
            A jelen szöveg munkaváltozat, amely még nem esett át teljes körű jogi szakértői
            felülvizsgálaton.
          </DisclaimerBanner>
          <div className="prose-content mt-8">
            <h2>A tartalom jellege</h2>
            <p>
              A weboldalon megjelenő ügyakták, idővonalak, kapcsolati gráfok és állítás–forrás
              mátrixok tényfeltáró, közérthető céllal készülnek, és nem minősülnek jogi
              állásfoglalásnak, hatósági megállapításnak vagy bűnösségi ítéletnek. A mesterséges
              intelligencia által előkészített jelzés önmagában nem bizonyíték.
            </p>
            <h2>Ártatlanság vélelme</h2>
            <p>
              A weboldal tartalma tiszteletben tartja az ártatlanság vélelmét. Jogerős hatósági
              vagy bírósági döntés hiányában a projekt sem címében, sem tartalmában nem
              állíthatja, hogy valamely személy vagy szervezet korrupciót követett el.
            </p>
            <h2>Felelősségkorlátozás</h2>
            <p>
              A projektet megvalósító szervezet törekszik a közzétett információ pontosságára és
              forrásalapúságára, de nem vállal felelősséget a harmadik felek által közzétett
              eredeti dokumentumok esetleges hibáiért. Hiba észlelése esetén kérjük, jelezd a{" "}
              <a href="/hibajelzes" className="text-maroon-700 underline underline-offset-2">
                Hibajelzés és helyreigazítás
              </a>{" "}
              oldalon leírt módon.
            </p>
            <h2>Szellemi tulajdon</h2>
            <p>
              A weboldal saját szerkesztésű tartalmai (ügyaktaleírások, magyarázatok, módszertani
              anyagok) a projektet megvalósító szervezet szellemi tulajdonát képezik, eltérő
              jelölés hiányában. Az idézett hivatalos dokumentumok jogi státusza a
              forrásintézményt illeti.
            </p>
            <h2>Alkalmazandó jog</h2>
            <p>
              A weboldal működésére a magyar jog, valamint az Európai Unió vonatkozó
              jogszabályai az irányadók.
            </p>
          </div>
        </Container>
      </Section>
    </>
  );
}
