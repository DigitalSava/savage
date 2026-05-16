import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { projects } from "@/data/projects";
import { routeSeo } from "@/data/seo";
import { buildAbsoluteUrl } from "@/utils/seo";

const staticRoutes = [
  routeSeo.home,
  routeSeo.projects,
  routeSeo.about,
  routeSeo.contact,
];
const monthlyChangeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] =
  "monthly";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = siteConfig.updatedAt;
  const staticEntries = staticRoutes.map((route) =>
    buildSitemapEntry(route.path, lastModified, route.path === "/" ? 1 : 0.8),
  );
  const projectEntries = projects.map((project) =>
    buildSitemapEntry(project.href, lastModified, 0.7),
  );

  return [...staticEntries, ...projectEntries];
}

function buildSitemapEntry(
  path: string,
  lastModified: string,
  priority: number,
): MetadataRoute.Sitemap[number] {
  return {
    url: buildAbsoluteUrl(path),
    lastModified,
    changeFrequency: monthlyChangeFrequency,
    priority,
  };
}
