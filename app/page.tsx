import { AboutSection } from "@/components/sections/about-section";
import { AuthoritySection } from "@/components/sections/authority-section";
import { FinalCtaSection } from "@/components/sections/final-cta-section";
import { HeroSection } from "@/components/sections/hero-section";
import { HowSection } from "@/components/sections/how-section";
import { ServicesSection } from "@/components/sections/services-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { ThinkingSection } from "@/components/sections/thinking-section";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Alison Graham",
  jobTitle: "Executive Coach",
  description:
    "Executive coach, human thinking partner, and critical friend for senior professionals and board-level leaders.",
  knowsAbout: [
    "Executive coaching",
    "Finance leadership",
    "Governance",
    "Board advisory",
    "Leadership development",
  ],
  alumniOf: "Barefoot Coaching",
};

export default function HomePage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <HeroSection />
      <AboutSection />
      <HowSection />
      <ServicesSection />
      <AuthoritySection />
      <ThinkingSection />
      <TestimonialsSection />
      <FinalCtaSection />
    </main>
  );
}
