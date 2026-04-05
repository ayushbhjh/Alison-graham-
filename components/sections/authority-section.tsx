import { authority } from "@/lib/content";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

export function AuthoritySection() {
  return (
    <section id="experience" className="section-shell">
      <Container>
        <Reveal className="grid gap-10 md:grid-cols-[0.95fr_1.05fr] md:gap-16">
          <div>
            <p className="eyebrow">Experience & Authority</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">
              Built through practice, trusted at board level.
            </h2>
          </div>

          <ol className="space-y-5 border-l border-line pl-6">
            {authority.map((item, index) => (
              <Reveal key={item} delay={index * 0.05}>
                <li className="text-base leading-relaxed text-ink/80 md:text-lg">
                  <span className="mr-3 font-serif text-accent">0{index + 1}</span>
                  {item}
                </li>
              </Reveal>
            ))}
          </ol>
        </Reveal>
      </Container>
    </section>
  );
}
