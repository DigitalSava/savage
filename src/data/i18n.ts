import type { LocaleDictionary, LocalizedRouteMap } from "@/types/i18n";

export const localeDictionaries = [
  {
    locale: "es",
    name: "Español",
    routes: {
      about: "Nosotros",
      contact: "Contacto",
      home: "Inicio",
      projects: "Proyectos",
    },
    studioSummary:
      "Savage es un estudio creativo de branding, identidad visual, experiencia de marca y diseño digital.",
  },
  {
    locale: "en",
    name: "English",
    routes: {
      about: "About",
      contact: "Contact",
      home: "Home",
      projects: "Projects",
    },
    studioSummary:
      "Savage is a creative studio for branding, visual identity, brand experience and digital design.",
  },
] satisfies LocaleDictionary[];

export const localizedRoutes: LocalizedRouteMap = {
  "/": {
    en: "/en",
    es: "/",
  },
  "/contacto": {
    en: "/en/contact",
    es: "/contacto",
  },
  "/nosotros": {
    en: "/en/about",
    es: "/nosotros",
  },
  "/proyectos": {
    en: "/en/projects",
    es: "/proyectos",
  },
};
