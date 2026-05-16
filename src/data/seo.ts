import type { RouteSeo } from "@/types/seo";

export const routeSeo = {
  about: {
    title: "Nosotros",
    description:
      "Conoce el enfoque, los servicios y las señales institucionales de Savage Design Studio.",
    path: "/nosotros",
  },
  contact: {
    title: "Contacto",
    description:
      "Inicia una conversación con Savage para proyectos de marca, identidad, experiencia y diseño digital.",
    path: "/contacto",
  },
  home: {
    title: "Branding, identidad visual y dirección digital",
    description:
      "Savage diseña marcas con estrategia, carácter y dirección visual para identidad, experiencia, contenido y web.",
    path: "/",
  },
  projects: {
    title: "Proyectos",
    description:
      "Explora casos editoriales de Savage: identidad visual, experiencia de marca, contenido y diseño digital.",
    path: "/proyectos",
  },
} satisfies Record<string, RouteSeo>;
