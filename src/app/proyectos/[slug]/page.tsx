import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProjectDetail } from "@/components/projects/project-detail";
import { siteConfig } from "@/config/site";
import { projects } from "@/data/projects";
import type { ProjectPageProps } from "@/types/project-page";
import { buildProjectMetadata } from "@/utils/seo";
import {
  getProjectBySlug,
  getProjectNavigation,
  getProjectStaticParams,
} from "@/utils/projects";

export function generateStaticParams() {
  return getProjectStaticParams(projects);
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(projects, slug);

  if (!project) {
    return {
      title: `Proyecto no encontrado | ${siteConfig.name}`,
    };
  }

  return buildProjectMetadata(project);
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(projects, slug);
  const navigation = getProjectNavigation(projects, slug);

  if (!project || !navigation) {
    notFound();
  }

  return <ProjectDetail navigation={navigation} project={project} />;
}
