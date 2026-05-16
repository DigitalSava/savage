import type { LocalizedRouteMap } from "@/types/seo";
import type { Locale } from "@/types/site";

export type LocaleDictionary = {
  locale: Locale;
  name: string;
  routes: {
    about: string;
    contact: string;
    home: string;
    projects: string;
  };
  studioSummary: string;
};

export type { LocalizedRouteMap };
