import { projectGridLayouts } from "@/constants/home";
import type { ProjectGridLayout } from "@/types/home";

export function getProjectGridLayout(index: number): ProjectGridLayout {
  return projectGridLayouts[index % projectGridLayouts.length];
}

