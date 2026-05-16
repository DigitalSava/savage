import type { Project } from "@/types/project";

export type ProjectPageParams = {
  slug: string;
};

export type ProjectPageProps = {
  params: Promise<ProjectPageParams>;
};

export type ProjectNavigation = {
  next: Project;
  previous: Project;
};

