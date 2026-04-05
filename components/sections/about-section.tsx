import { about } from "@/lib/content";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

export function AboutSection() {
  return (
    <section id="about" className="section-shell">
      <Container>
        <Reveal className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
          <div>
            <p className="eyebrow">About</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">
              A lifetime at the table where consequential decisions are made.
            </h2>
          </div>

          <div className="space-y-6 text-lg leading-relaxed text-ink/80">
            <p>{about.intro}</p>
            <p>{about.story}</p>
            <p className="text-ink">{about.closing}</p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
