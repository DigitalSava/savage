import type { FooterLinkGroup } from "@/types/footer";

export const footerLinkGroups = [
  {
    title: "Explorar",
    links: [
      {
        href: "/proyectos",
        label: "Proyectos",
      },
      {
        href: "/nosotros",
        label: "Nosotros",
      },
      {
        href: "/contacto",
        label: "Contacto",
      },
    ],
  },
  {
    title: "Social",
    links: [
      {
        href: "https://www.instagram.com/",
        label: "Instagram",
      },
      {
        href: "https://www.linkedin.com/",
        label: "LinkedIn",
      },
      {
        href: "https://www.behance.net/",
        label: "Behance",
      },
    ],
  },
] satisfies FooterLinkGroup[];

