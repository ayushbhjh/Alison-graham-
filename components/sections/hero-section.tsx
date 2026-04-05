import Link from "next/link";
import Image from "next/image";
import { bookingLink, hero } from "@/lib/content";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

export function HeroSection() {
  return (
    <section className="section-shell pt-28 md:pt-36">
      <Container>
        <div className="grid items-end gap-12 md:grid-cols-[1.1fr_0.9fr] md:gap-16">
          <Reveal className="max-w-reading">
            <p className="eyebrow">Alison Graham</p>
            <h1 className="mt-5 font-serif text-5xl leading-[1.05] tracking-tight md:text-7xl">
              {hero.headline}
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-ink/80 md:text-xl">
              {hero.subheadline}
            </p>
            <p className="mt-10 border-l border-line pl-5 text-base leading-relaxed text-ink/75">
              {hero.philosophy}
            </p>

            <div className="mt-12 flex flex-wrap items-center gap-4">
              <Link
                href={bookingLink}
                className="btn-primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                Book a Conversation
              </Link>
              <Link href="#services" className="btn-secondary">
                Work With Me
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="mx-auto w-full max-w-md md:mx-0 md:ml-auto">
            <figure className="border border-line/80 bg-ivory/60 p-3">
              <Image
                src="/alison.jpeg"
                alt="Portrait of Alison Graham"
                width={900}
                height={900}
                priority
                className="h-auto w-full object-cover"
              />
            </figure>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
