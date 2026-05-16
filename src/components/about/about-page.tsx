import { AboutHero } from "@/components/about/about-hero";
import { AboutPrinciples } from "@/components/about/about-principles";
import { AboutProcess } from "@/components/about/about-process";
import { AboutSignals } from "@/components/about/about-signals";
import { AboutServices } from "@/components/about/about-services";
import { LanguageSummary } from "@/components/about/language-summary";
import { Reveal } from "@/components/motion/reveal";

export function AboutPageContent() {
  return (
    <main>
      <Reveal>
        <AboutHero />
      </Reveal>
      <Reveal>
        <AboutSignals />
      </Reveal>
      <Reveal>
        <AboutPrinciples />
      </Reveal>
      <Reveal>
        <AboutServices />
      </Reveal>
      <Reveal>
        <LanguageSummary />
      </Reveal>
      <Reveal>
        <AboutProcess />
      </Reveal>
    </main>
  );
}
