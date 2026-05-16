import type { Service, SiteConfig, StudioStat } from "@/types/site";

export const siteConfig: SiteConfig = {
  name: "Savage",
  legalName: "Savage Design Studio",
  year: "2026",
  url: "https://savage.pe",
  ogImageAlt:
    "Savage Design Studio, dirección visual para marcas con estrategia y carácter.",
  updatedAt: "2026-05-13",
  location: "Ica, Perú",
  defaultLocale: "es",
  locales: ["es", "en"],
  description:
    "Estudio creativo de branding, identidad visual, experiencia de marca y diseño digital.",
  descriptionEn:
    "Creative studio for branding, visual identity, brand experience and digital design.",
  keywords: [
    "branding",
    "identidad visual",
    "diseño de marca",
    "estrategia de marca",
    "diseño web",
    "Savage Design Studio",
  ],
  contact: {
    email: "hola@savage.pe",
    webhookEnv: "N8N_CONTACT_WEBHOOK_URL",
  },
};

export const studioStats = [
  {
    value: "10",
    label: "años",
  },
  {
    value: "50",
    label: "marcas en más de 12 sectores",
  },
  {
    value: "98%",
    label: "clientes por recomendación",
  },
  {
    value: "70",
    label: "NPS",
  },
] satisfies StudioStat[];

export const services = [
  {
    title: "Diseño de marca",
    area: "Branding",
  },
  {
    title: "Naming y arquitectura",
    area: "Identidad verbal",
  },
  {
    title: "Consultoría de marca",
    area: "Estrategia",
  },
  {
    title: "Diseño de experiencia de marca",
    area: "Brand experience",
  },
  {
    title: "Experiencia audiovisual de marca",
    area: "Contenido",
  },
  {
    title: "Diseño y desarrollo web",
    area: "Digital",
  },
  {
    title: "Diseño outsourcing",
    area: "In-house",
  },
  {
    title: "Social media",
    area: "Digital",
  },
] satisfies Service[];
