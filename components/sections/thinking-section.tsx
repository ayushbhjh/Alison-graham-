import { bookingLink, essays } from "@/lib/content";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

export function ThinkingSection() {
  return (
    <section id="thinking" className="section-shell">
      <Container>
        <Reveal>
          <p className="eyebrow">Philosophy & Thinking</p>
          <h2 className="mt-4 max-w-3xl font-serif text-4xl leading-tight md:text-5xl">
            Essays on judgement, integrity, and responsible leadership in uncertain times.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {essays.map((essay, index) => (
            <Reveal
              key={essay.title}
              delay={index * 0.06}
              className="rounded-sm border border-line bg-ivory/40 p-7"
            >
              <h3 className="font-serif text-2xl leading-tight">{essay.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-ink/75 md:text-base">
                {essay.excerpt}
              </p>
              <a
                href={bookingLink}
                className="link-refined mt-8"
                target="_blank"
                rel="noopener noreferrer"
              >
                Discuss This Theme
              </a>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
