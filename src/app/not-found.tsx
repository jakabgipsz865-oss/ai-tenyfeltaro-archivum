import { CTAButton, Section } from "@/components/ui";
import Container from "@/components/Container";

export default function NotFound() {
  return (
    <Section className="py-24 text-center">
      <Container>
        <p className="font-heading text-sm font-semibold uppercase tracking-widest text-maroon-700">
          404
        </p>
        <h1 className="mt-3 font-heading text-3xl font-bold text-ink sm:text-4xl">
          Ez az oldal nem található
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-text-muted">
          A keresett tartalom lehet, hogy elköltözött, vagy még nem készült el. Térj vissza a
          főoldalra, vagy nézd meg a projekt bemutatóját.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <CTAButton href="/" variant="primary">
            Vissza a főoldalra
          </CTAButton>
          <CTAButton href="/a-projektrol" variant="secondary">
            A projektről
          </CTAButton>
        </div>
      </Container>
    </Section>
  );
}
