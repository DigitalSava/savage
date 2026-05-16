import type { Metadata } from "next";

import { ProjectIndex } from "@/components/projects/project-index";
import { routeSeo } from "@/data/seo";
import { buildPageMetadata } from "@/utils/seo";

export const metadata: Metadata = buildPageMetadata(routeSeo.projects);

export default function ProjectsPage() {
  return <ProjectIndex />;
}
