import type { HeroAction, HomeCopy } from "@/types/home";

export const homeCopy: HomeCopy = {
  eyebrow: "Savage Design Studio",
  heroTitle: "Somos Savage",
  title: "Diseñamos marcas con estrategia, carácter y dirección visual.",
  description:
    "Somos un estudio creativo que construye identidad, experiencia y sistemas digitales para marcas que necesitan verse tan claras como se sienten.",
  manifestoTitle: "La marca no vive solo en un logo.",
  manifesto:
    "Vive en cómo se nombra, cómo se presenta, cómo se mueve y cómo aparece en cada punto de contacto. Savage une estrategia, identidad visual y experiencia digital para construir sistemas coherentes, memorables y listos para crecer.",
  projectEyebrow: "Proyectos destacados",
  projectTitle: "Una grilla editorial para marcas con dirección.",
  projectDescription:
    "Casos seleccionados para mostrar cómo conviven identidad, estrategia, contenido y experiencia digital dentro de un sistema visual coherente.",
  languageNote: "Base preparada para contenido en español e inglés.",
};

export const homeHeroActions = [
  {
    href: "/proyectos",
    label: "Ver proyectos",
    variant: "primary",
  },
  {
    href: "/contacto",
    label: "Hablemos",
    variant: "secondary",
  },
] satisfies HeroAction[];
