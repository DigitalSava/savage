import type { ProjectNavigation } from "@/types/project-page";
import type { Project } from "@/types/project";

export function getFeaturedProjects(projects: readonly Project[]): Project[] {
  return projects.filter((project) => project.featured);
}

export function getProjectsByService(
  projects: readonly Project[],
  serviceTitle: string,
): Project[] {
  return projects.filter((project) =>
    project.services.some(
      (s) => s.toLowerCase() === serviceTitle.toLowerCase(),
    ),
  );
}

export function getProjectBySlug(
  projects: readonly Project[],
  slug: string,
): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getProjectStaticParams(
  projects: readonly Project[],
): Array<{ slug: string }> {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export function getProjectNavigation(
  projects: readonly Project[],
  slug: string,
): ProjectNavigation | undefined {
  const currentIndex = projects.findIndex((project) => project.slug === slug);

  if (currentIndex < 0) {
    return undefined;
  }

  const previousIndex = currentIndex === 0 ? projects.length - 1 : currentIndex - 1;
  const nextIndex = currentIndex === projects.length - 1 ? 0 : currentIndex + 1;

  return {
    previous: projects[previousIndex],
    next: projects[nextIndex],
  };
}

