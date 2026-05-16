# Hitos de migración y reconstrucción visual de Savage

Este directorio organiza la migración de la interfaz anterior en React + Vite hacia Next.js, usando como base:

- `docs/DESARROLLO_PROYECTO.md`
- `.agents/rules.md`
- La estructura actual del proyecto Next.js en `src/app`
- La referencia visual de `https://after.pe/es`
- La referencia del despliegue anterior `https://savage-pi.vercel.app/`, a validar durante implementación visual

La intención no es copiar archivos de Vite uno a uno, sino reconstruir la experiencia con App Router, Server Components por defecto y Client Components solo donde haya interactividad, animación o acceso al navegador.

## Decisiones base de empresa

- Marca final del sitio: **Savage**.
- Tono: estudio creativo/de branding, editorial, premium y seguro.
- Idiomas: español e inglés.
- Proyectos iniciales: data editorial placeholder hasta contar con material real definitivo.
- Detalles de proyecto: deben contemplar galería de material gráfico y comparador Antes/Después tipo Squoosh.
- Contacto: formulario conectado a un webhook de n8n para enviar la solicitud a un correo específico.
- Estilos: usar siempre Tailwind; no escribir CSS personalizado.
- Código: types/interfaces separados, componentes pequeños, lógica de negocio en `utils` o `services`, patrones DRY y TypeScript estricto.
- Servicios base desde `SVG_Presentación_Team.pdf`: Diseño de marca, Naming y Arquitectura, Consultoría de marca, Diseño de Experiencia de Marca, Experiencia audiovisual de marca, Diseño y Desarrollo Web, Diseño outsourcing y Social Media.
- Señales institucionales disponibles: 10 años, 50 marcas en más de 12 sectores, clientes por recomendación y NPS 70.

## Orden sugerido

1. [Hito 01 - Fundaciones Next.js y dirección visual](./01-fundaciones-next-direccion-visual.md)
2. [Hito 02 - Layout global, navegación, footer y shell interactivo](./02-layout-global-navegacion-footer.md)
3. [Hito 03 - Home editorial y proyectos destacados](./03-home-editorial-proyectos-destacados.md)
4. [Hito 04 - Sistema de proyectos y detalle dinámico](./04-sistema-proyectos-detalle-dinamico.md)
5. [Hito 05 - Páginas institucionales Nosotros y Contacto](./05-nosotros-contacto.md)
6. [Hito 06 - Movimiento, transiciones, responsive y accesibilidad](./06-movimiento-responsive-accesibilidad.md)
7. [Hito 07 - Contenido, SEO, assets y preparación editorial](./07-contenido-seo-assets.md)
8. [Hito 08 - Validación final, performance y entrega](./08-validacion-final-performance-entrega.md)

## Criterio general de avance

Un hito se considera terminado solo cuando cumple su Definition of Done, pasa las validaciones técnicas indicadas y respeta las reglas UX/UI del proyecto: estética editorial premium, jerarquía clara, grilla visual cuidada, movimiento intencional, accesibilidad mínima, responsive real y textos correctamente codificados en UTF-8.
