import { testimonials } from "@/lib/content";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

export function TestimonialsSection() {
  return (
    <section className="section-shell">
      <Container>
        <Reveal>
          <p className="eyebrow">Selected Reflections</p>
        </Reveal>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {testimonials.map((item, index) => (
            <Reveal
              key={item.author}
              delay={index * 0.08}
              className="border-t border-line pt-6"
            >
              <blockquote className="font-serif text-2xl leading-relaxed text-ink/90">
                "{item.quote}"
              </blockquote>
              <p className="mt-5 text-xs uppercase tracking-[0.15em] text-ink/65">
                {item.author}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
