import type { Metadata } from "next";

import { FoundationHome } from "@/components/home/foundation-home";
import { routeSeo } from "@/data/seo";
import { buildPageMetadata } from "@/utils/seo";

export const metadata: Metadata = buildPageMetadata(routeSeo.home);

export default function Home() {
  return <FoundationHome />;
}
