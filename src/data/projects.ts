import type { Project } from "@/types/project";

import { getFeaturedProjects } from "@/utils/projects";

export const projects: Project[] = [
  {
    slug: "origen-vivo",
    title: "Origen Vivo",
    category: "Branding e identidad visual",
    client: "Origen Vivo",
    year: "2026",
    summary:
      "Sistema editorial para una marca gastronómica con enfoque artesanal y presencia digital.",
    challenge:
      "Ordenar una marca con muchos estímulos visuales y poca consistencia entre carta, empaque y presencia digital.",
    result:
      "Un sistema cálido y flexible que combina identidad, fotografía conceptual y aplicaciones listas para crecer.",
    services: ["Diseño de marca", "Experiencia de marca", "Contenido estratégico"],
    scope: ["Identidad visual", "Packaging", "Sistema social", "Dirección gráfica"],
    href: "/proyectos/origen-vivo",
    cover: "/projects/restaurant-mockup.png",
    coverAlt: "Identidad visual y piezas editoriales para Origen Vivo.",
    featured: true,
    gallery: [
      {
        src: "/projects/origen-vivo.svg",
        alt: "Sistema de identidad visual de Origen Vivo aplicado en piezas editoriales.",
        caption: "Sistema principal de marca",
      },
      {
        src: "/projects/casa-lima.svg",
        alt: "Aplicaciones gráficas de Origen Vivo en soportes impresos.",
        caption: "Aplicaciones impresas",
      },
      {
        src: "/projects/atlas-social.svg",
        alt: "Piezas digitales modulares para redes sociales de Origen Vivo.",
        caption: "Contenido social",
      },
    ],
    content: [
      {
        title: "Dirección",
        body:
          "El proyecto parte de una marca gastronómica con buen producto, pero sin una narrativa visual consistente. La solución construye un lenguaje editorial, cercano y sensorial.",
      },
      {
        title: "Sistema",
        body:
          "La identidad se organizó en capas: logotipo, paleta sobria, composición fotográfica y una grilla flexible para piezas digitales e impresas.",
      },
    ],
    comparisons: [
      {
        title: "Identidad principal",
        context:
          "Comparación entre una presencia visual dispersa y una identidad más clara, modular y reconocible.",
        before: "/projects/origen-vivo.svg",
        after: "/projects/savage-hero.svg",
        beforeAlt: "Versión anterior de la identidad de Origen Vivo.",
        afterAlt: "Versión rediseñada de la identidad de Origen Vivo.",
      },
    ],
  },
  {
    slug: "casa-lima",
    title: "Casa Lima",
    category: "Experiencia de marca",
    client: "Casa Lima",
    year: "2026",
    summary:
      "Dirección visual para una experiencia hospitality con piezas impresas, digitales y ambientales.",
    challenge:
      "Crear una experiencia visual capaz de sostener hospitalidad, memoria local y presencia contemporánea.",
    result:
      "Un sistema de marca sereno, con materiales editoriales y puntos de contacto que se sienten parte de un mismo lugar.",
    services: ["Diseño de experiencia de marca", "Diseño de marca", "Dirección audiovisual"],
    scope: ["Brand experience", "Piezas impresas", "Señalética", "Dirección visual"],
    href: "/proyectos/casa-lima",
    cover: "/projects/branding-mockup.png",
    coverAlt: "Piezas de identidad visual para Casa Lima.",
    featured: true,
    gallery: [
      {
        src: "/projects/casa-lima.svg",
        alt: "Sistema visual de Casa Lima con piezas editoriales y ambientales.",
        caption: "Lenguaje de experiencia",
      },
      {
        src: "/projects/lumbre.svg",
        alt: "Aplicación cromática y compositiva para Casa Lima.",
        caption: "Códigos gráficos",
      },
    ],
    content: [
      {
        title: "Atmósfera",
        body:
          "La identidad busca que cada punto de contacto se sienta sobrio y reconocible, desde la pieza impresa hasta el entorno físico.",
      },
    ],
    comparisons: [],
  },
  {
    slug: "norte-studio",
    title: "Norte Studio",
    category: "Diseño y desarrollo web",
    client: "Norte Studio",
    year: "2026",
    summary:
      "Interfaz digital para un estudio creativo con narrativa visual, grilla flexible y contenido bilingüe.",
    challenge:
      "Traducir una identidad de estudio en una experiencia web clara, editorial y fácil de escalar.",
    result:
      "Una interfaz modular con jerarquía fuerte, contenido bilingüe y una grilla preparada para casos de estudio.",
    services: ["Diseño y desarrollo web", "Diseño UX/UI", "Identidad digital"],
    scope: ["Arquitectura web", "UI editorial", "Sistema responsive", "Contenido bilingüe"],
    href: "/proyectos/norte-studio",
    cover: "/projects/digital-mockup.png",
    coverAlt: "Diseño de interfaz digital para Norte Studio.",
    featured: true,
    gallery: [
      {
        src: "/projects/norte-studio.svg",
        alt: "Interfaz editorial para Norte Studio.",
        caption: "Sistema digital",
      },
      {
        src: "/projects/terra-lab.svg",
        alt: "Módulos de contenido para Norte Studio.",
        caption: "Módulos de contenido",
      },
    ],
    content: [
      {
        title: "Interfaz",
        body:
          "La experiencia digital se construyó alrededor de una grilla flexible que permite presentar servicios, casos y narrativa sin perder claridad.",
      },
    ],
    comparisons: [],
  },
  {
    slug: "terra-lab",
    title: "Terra Lab",
    category: "Consultoría de marca",
    client: "Terra Lab",
    year: "2026",
    summary:
      "Arquitectura narrativa para una plataforma de innovación agrícola con tono técnico y cercano.",
    challenge:
      "Hacer entendible una propuesta técnica sin perder autoridad ni cercanía frente a públicos empresariales.",
    result:
      "Una arquitectura de marca simple, con mensajes por audiencia y un sistema visual de lectura rápida.",
    services: ["Consultoría de marca", "Naming y arquitectura", "Diseño de marca"],
    scope: ["Estrategia", "Arquitectura narrativa", "Sistema visual", "Mensajes clave"],
    href: "/proyectos/terra-lab",
    cover: "/projects/packaging-mockup.png",
    coverAlt: "Sistema de marca y arquitectura visual para Terra Lab.",
    featured: true,
    gallery: [
      {
        src: "/projects/terra-lab.svg",
        alt: "Sistema estratégico y visual para Terra Lab.",
        caption: "Arquitectura de marca",
      },
      {
        src: "/projects/origen-vivo.svg",
        alt: "Piezas editoriales de Terra Lab.",
        caption: "Piezas editoriales",
      },
    ],
    content: [
      {
        title: "Claridad",
        body:
          "El trabajo reduce complejidad sin simplificar en exceso: nombra, ordena y jerarquiza una propuesta técnica para volverla accionable.",
      },
    ],
    comparisons: [],
  },
  {
    slug: "lumbre",
    title: "Lumbre",
    category: "Naming e identidad verbal",
    client: "Lumbre",
    year: "2026",
    summary:
      "Naming, voz y manifiesto para una marca de bienestar con sensibilidad contemporánea.",
    challenge:
      "Crear un nombre y una voz capaces de sentirse íntimos, memorables y suficientemente flexibles para crecer.",
    result:
      "Una identidad verbal con manifiesto, tono de marca y aplicaciones visuales sobrias para canales digitales.",
    services: ["Naming y arquitectura", "Identidad verbal", "Diseño de marca"],
    scope: ["Naming", "Manifiesto", "Tono de voz", "Sistema base"],
    href: "/proyectos/lumbre",
    cover: "/projects/wine-mockup.png",
    coverAlt: "Naming e identidad verbal para Lumbre.",
    featured: true,
    gallery: [
      {
        src: "/projects/lumbre.svg",
        alt: "Sistema de identidad verbal para Lumbre.",
        caption: "Identidad verbal",
      },
      {
        src: "/projects/casa-lima.svg",
        alt: "Aplicaciones visuales de Lumbre.",
        caption: "Aplicaciones de marca",
      },
    ],
    content: [
      {
        title: "Voz",
        body:
          "La identidad verbal define una personalidad cálida y precisa, evitando clichés del bienestar y priorizando recordación.",
      },
    ],
    comparisons: [],
  },
  {
    slug: "atlas-social",
    title: "Atlas Social",
    category: "Social media y contenido",
    client: "Atlas Social",
    year: "2026",
    summary:
      "Sistema de contenido estratégico para una comunidad empresarial con piezas modulares.",
    challenge:
      "Pasar de piezas aisladas a un sistema de comunicación reconocible, rápido de producir y fácil de mantener.",
    result:
      "Una biblioteca modular de contenido que permite sostener presencia digital con consistencia editorial.",
    services: ["Social media", "Contenido estratégico", "Diseño outsourcing"],
    scope: ["Sistema de contenido", "Plantillas", "Dirección editorial", "Producción mensual"],
    href: "/proyectos/atlas-social",
    cover: "/projects/social-mockup.png",
    coverAlt: "Sistema modular de contenido para Atlas Social.",
    featured: true,
    gallery: [
      {
        src: "/projects/atlas-social.svg",
        alt: "Sistema visual modular de Atlas Social.",
        caption: "Sistema modular",
      },
      {
        src: "/projects/norte-studio.svg",
        alt: "Plantillas digitales para Atlas Social.",
        caption: "Plantillas digitales",
      },
    ],
    content: [
      {
        title: "Ritmo",
        body:
          "El sistema permite crear series de contenido sin empezar desde cero, manteniendo consistencia visual y claridad estratégica.",
      },
    ],
    comparisons: [],
  },
];

export const featuredProjects = getFeaturedProjects(projects);
