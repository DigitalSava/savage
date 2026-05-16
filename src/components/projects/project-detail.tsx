import { Reveal } from "@/components/motion/reveal";
import { ProjectComparisons } from "@/components/projects/project-comparisons";
import { ProjectDetailHero } from "@/components/projects/project-detail-hero";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { ProjectNarrative } from "@/components/projects/project-narrative";
import { ProjectPager } from "@/components/projects/project-navigation";
import { ProjectOverview } from "@/components/projects/project-overview";
import type { ProjectNavigation } from "@/types/project-page";
import type { Project } from "@/types/project";

export function ProjectDetail({
  navigation,
  project,
}: Readonly<{ navigation: ProjectNavigation; project: Project }>) {
  return (
    <main>
      <Reveal>
        <ProjectDetailHero project={project} />
      </Reveal>
      <Reveal>
        <ProjectOverview project={project} />
      </Reveal>
      <Reveal>
        <ProjectNarrative project={project} />
      </Reveal>
      <Reveal>
        <ProjectGallery project={project} />
      </Reveal>
      <Reveal>
        <ProjectComparisons project={project} />
      </Reveal>
      <Reveal>
        <ProjectPager navigation={navigation} />
      </Reveal>
    </main>
  );
}
