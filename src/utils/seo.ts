import type { Metadata } from "next";

import { siteConfig } from "@/config/site";
import type { RouteSeo } from "@/types/seo";
import type { Project } from "@/types/project";

export function buildAbsoluteUrl(path: string) {
  return new URL(path, siteConfig.url).toString();
}

export function buildPageMetadata(route: RouteSeo): Metadata {
  return {
    title: route.title,
    description: route.description,
    alternates: {
      canonical: route.path,
    },
    openGraph: {
      title: `${route.title} | ${siteConfig.name}`,
      description: route.description,
      locale: "es_PE",
      siteName: siteConfig.name,
      type: "website",
      url: route.path,
    },
    twitter: {
      card: "summary_large_image",
      title: `${route.title} | ${siteConfig.name}`,
      description: route.description,
    },
  };
}

export function buildProjectMetadata(project: Project): Metadata {
  return {
    title: project.title,
    description: project.summary,
    alternates: {
      canonical: project.href,
    },
    openGraph: {
      title: `${project.title} | ${siteConfig.name}`,
      description: project.summary,
      images: [
        {
          url: project.cover,
          alt: project.coverAlt,
        },
      ],
      locale: "es_PE",
      siteName: siteConfig.name,
      type: "article",
      url: project.href,
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | ${siteConfig.name}`,
      description: project.summary,
      images: [project.cover],
    },
  };
}
