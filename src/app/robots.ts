import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { buildAbsoluteUrl } from "@/utils/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: buildAbsoluteUrl("/sitemap.xml"),
    host: siteConfig.url,
  };
}
