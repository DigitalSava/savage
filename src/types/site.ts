export type Locale = "es" | "en";

export type Service = {
  title: string;
  area: string;
};

export type SiteConfig = {
  name: string;
  legalName: string;
  year: string;
  url: string;
  ogImageAlt: string;
  updatedAt: string;
  location: string;
  defaultLocale: Locale;
  locales: Locale[];
  description: string;
  descriptionEn: string;
  keywords: string[];
  contact: {
    email: string;
    webhookEnv: string;
  };
};

export type StudioStat = {
  value: string;
  label: string;
};
