import { EditorialBand } from "@/components/home/editorial-band";
import { HeroSection } from "@/components/home/hero-section";
import { ManifestoSection } from "@/components/home/manifesto-section";
import { ProjectPreviewList } from "@/components/home/project-preview-list";
import { ServiceList } from "@/components/home/service-list";
import { Reveal } from "@/components/motion/reveal";

export function FoundationHome() {
  return (
    <main>
      <HeroSection />
      <Reveal>
        <ManifestoSection />
      </Reveal>
      <Reveal>
        <EditorialBand />
      </Reveal>
      <Reveal>
        <ProjectPreviewList />
      </Reveal>
      <Reveal>
        <ServiceList />
      </Reveal>
    </main>
  );
}
