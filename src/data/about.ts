import type { AboutPageContent } from "@/types/studio";

export const aboutPageContent: AboutPageContent = {
  hero: {
    eyebrow: "Nosotros",
    title: "Un estudio para marcas que necesitan criterio, sistema y carácter.",
    description:
      "Savage diseña marcas desde la estrategia hasta sus puntos de contacto: identidad, experiencia, contenido y presencia digital.",
    image: {
      src: "/projects/savage-hero.svg",
      alt: "Composición editorial de Savage con identidad visual y piezas de marca.",
    },
  },
  principles: [
    {
      title: "Estrategia antes que apariencia",
      description:
        "Cada decisión visual parte de una intención: posicionamiento, audiencia, tono y contexto competitivo.",
    },
    {
      title: "Sistemas, no piezas aisladas",
      description:
        "Construimos identidades capaces de sostener lanzamientos, campañas, web, social media y experiencias físicas.",
    },
    {
      title: "Dirección visual con oficio",
      description:
        "Trabajamos con contraste, ritmo, tipografía e imagen para que la marca se reconozca sin explicar demasiado.",
    },
  ],
  process: [
    {
      title: "Diagnóstico",
      description:
        "Leemos el negocio, el mercado y la cultura visual de la categoría para detectar oportunidades claras.",
    },
    {
      title: "Dirección",
      description:
        "Definimos narrativa, tono, arquitectura y criterios visuales antes de abrir producción.",
    },
    {
      title: "Sistema",
      description:
        "Diseñamos identidad, aplicaciones, contenido y activos digitales con una lógica replicable.",
    },
    {
      title: "Implementación",
      description:
        "Preparamos entregables, guías y piezas listas para que la marca salga con consistencia.",
    },
  ],
  clientSignals: [
    {
      title: "Clientes por recomendación",
      detail:
        "El 98% de los proyectos llega por confianza construida con fundadores, equipos y partners.",
    },
    {
      title: "Más de 12 sectores",
      detail:
        "Hemos trabajado con marcas en gastronomía, educación, bienestar, retail, tecnología y servicios.",
    },
    {
      title: "NPS 70",
      detail:
        "Una señal de relaciones sanas: procesos claros, criterio compartido y resultados accionables.",
    },
  ],
};
