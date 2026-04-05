import { bookingLink } from "@/lib/content";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

export function FinalCtaSection() {
  return (
    <section id="contact" className="section-shell border-b-0 pb-24 md:pb-32">
      <Container>
        <Reveal className="max-w-4xl">
          <p className="eyebrow">Private Advisory Conversation</p>
          <h2 className="mt-4 font-serif text-4xl leading-tight md:text-6xl">
            If you are navigating something complex, we can think it through together.
          </h2>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink/75">
            Initial conversations are discreet, direct, and tailored to your context.
          </p>
          <div className="mt-10">
            <a
              href={bookingLink}
              className="btn-primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Book a Conversation
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
