import type { Metadata } from "next";

import { ContactPageContent } from "@/components/contact/contact-page";
import { routeSeo } from "@/data/seo";
import { buildPageMetadata } from "@/utils/seo";

export const metadata: Metadata = buildPageMetadata(routeSeo.contact);

export default ContactPageContent;
