import { bookingLink, services } from "@/lib/content";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

export function ServicesSection() {
  return (
    <section id="services" className="section-shell">
      <Container>
        <Reveal>
          <p className="eyebrow">Services</p>
          <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">
            Focused support for senior leaders and boards.
          </h2>
        </Reveal>

        <div className="mt-14 space-y-10">
          {services.map((service, index) => (
            <Reveal
              key={service.title}
              delay={index * 0.06}
              className="grid gap-4 border-b border-line/70 pb-10 md:grid-cols-[1fr_1fr_auto] md:gap-8"
            >
              <h3 className="font-serif text-3xl leading-tight">{service.title}</h3>
              <div className="space-y-3 text-sm leading-relaxed text-ink/80 md:text-base">
                <p>
                  <span className="font-medium text-ink">For:</span> {service.forWho}
                </p>
                <p>
                  <span className="font-medium text-ink">Outcome:</span> {service.outcome}
                </p>
              </div>
              <div className="pt-2">
                <a
                  href={bookingLink}
                  className="link-refined"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book a Conversation
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
