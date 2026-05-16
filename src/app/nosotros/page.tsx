import type { Metadata } from "next";

import { AboutPageContent } from "@/components/about/about-page";
import { routeSeo } from "@/data/seo";
import { buildPageMetadata } from "@/utils/seo";

export const metadata: Metadata = buildPageMetadata(routeSeo.about);

export default AboutPageContent;
