import { siteConfig } from "@/config/site";
import type { ContactFieldConfig, ContactPageContent } from "@/types/contact";

export const contactPageContent: ContactPageContent = {
  eyebrow: "Contacto",
  title: "Hablemos de una marca con dirección.",
  description:
    "Cuéntanos qué estás construyendo, en qué etapa estás y qué necesitas resolver. Te responderemos desde el estudio con una primera lectura del proyecto.",
  responseNote:
    "El formulario está preparado para n8n mediante webhook server-side. El destino final será el correo definido por Savage.",
};

export const contactFields = [
  {
    id: "name",
    label: "Nombre",
    placeholder: "Tu nombre",
    required: true,
    type: "text",
  },
  {
    id: "email",
    label: "Correo",
    placeholder: "nombre@empresa.com",
    required: true,
    type: "email",
  },
  {
    id: "company",
    label: "Empresa",
    placeholder: "Marca o compañía",
    required: false,
    type: "text",
  },
  {
    id: "message",
    label: "Mensaje",
    placeholder: "Cuéntanos sobre el proyecto, tiempos y objetivo.",
    required: true,
    type: "textarea",
  },
] satisfies ContactFieldConfig[];

export const contactChannels = [
  {
    title: "Correo",
    value: siteConfig.contact.email,
    href: `mailto:${siteConfig.contact.email}`,
  },
  {
    title: "Ubicación",
    value: siteConfig.location,
    href: "/contacto",
  },
];
