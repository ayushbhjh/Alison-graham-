import { approach } from "@/lib/content";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

export function HowSection() {
  return (
    <section id="how" className="section-shell">
      <Container>
        <Reveal>
          <p className="eyebrow">How She Works</p>
          <h2 className="mt-4 max-w-3xl font-serif text-4xl leading-tight md:text-5xl">
            Thought partnership for leaders facing complexity, consequence, and change.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {approach.map((item, index) => (
            <Reveal
              key={item.title}
              delay={index * 0.08}
              className="border-t border-line pt-6"
            >
              <h3 className="font-serif text-2xl leading-tight">{item.title}</h3>
              <p className="mt-4 leading-relaxed text-ink/75">{item.description}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
