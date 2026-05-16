# Hito 01 - Fundaciones Next.js y dirección visual

## Descripción del objetivo

Preparar la base técnica y visual de Savage en Next.js para que la reconstrucción de interfaces tenga una arquitectura clara, consistente con App Router y alineada con el lenguaje editorial premium definido en `.agents/rules.md`.

Este hito convierte el estado inicial de `create-next-app` en una base real del proyecto: estructura, convenciones, tokens visuales, tipografías, metadatos iniciales y criterio de organización para componentes, datos y rutas.

## Tareas del hito

- Auditar el estado actual de `src/app`, `package.json`, `next.config.ts`, `globals.css` y assets en `public`.
- Definir la estructura base de carpetas para componentes compartidos, datos editoriales, hooks, utilidades y secciones.
- Reemplazar textos y estilos de plantilla de Next.js por una base visual Savage.
- Establecer **Savage** como marca final visible del sitio.
- Incorporar como fuente de contenido institucional el PDF `SVG_Presentación_Team.pdf`.
- Definir tokens visuales mediante Tailwind y constantes reutilizables para fondo, texto, muted, bordes, tamaños, spacing y capas.
- Definir la estrategia tipográfica para titulares editoriales y texto funcional.
- Configurar metadata base del sitio: título, descripción, idioma y estructura inicial de SEO.
- Definir estrategia bilingüe español/inglés para rutas, textos o estructura de contenidos.
- Definir estrategia de assets: imágenes locales en `public` o `src/assets`, y patrones remotos si se usan imágenes externas con `next/image`.
- Documentar las decisiones iniciales cuando afecten a todos los hitos siguientes.

## Requerimientos técnicos

- Usar App Router bajo `src/app`.
- Mantener `layout.tsx` como Root Layout con `<html>` y `<body>`.
- Usar Server Components por defecto.
- Usar `"use client"` solo para componentes con estado, efectos, eventos, GSAP, Lenis, cursor, `window` o APIs del navegador.
- Respetar que las páginas públicas se exponen mediante `page.tsx`.
- Usar siempre Tailwind para estilos visuales y no escribir CSS personalizado.
- Mantener `globals.css` solo para la importación/configuración mínima de Tailwind cuando sea necesaria.
- Mantener interfaces y types en archivos separados dentro de una carpeta de tipado.
- Extraer lógica de negocio a funciones puras en `utils` o `services`.
- Mantener componentes pequeños, con máximo 170 líneas por componente.
- No introducir librerías UI genéricas salvo necesidad justificada.
- Revisar la documentación local de Next.js antes de tocar APIs sensibles del framework.

## Requerimientos funcionales

- El proyecto debe dejar de mostrar la pantalla genérica de Next.
- La base visual debe comunicar desde el primer viewport una identidad oscura, editorial y premium.
- La estructura debe permitir construir Inicio, Proyectos, Nosotros, Contacto y detalle de proyecto sin reordenamientos grandes.
- La base debe contemplar contenido en español e inglés.
- Las variables globales deben ser suficientes para mantener consistencia entre secciones.
- El sitio debe conservar una navegación futura simple y clara.

## Definition of Done del hito 01

- Existe una estructura de carpetas acordada y usable para la reconstrucción.
- `src/app/page.tsx` ya no contiene contenido de plantilla.
- `src/app/layout.tsx` tiene metadata base coherente con Savage.
- `src/app/globals.css` contiene únicamente la importación/configuración mínima de Tailwind.
- La marca visible y metadata inicial usan Savage, no After ni textos de plantilla.
- La estrategia bilingüe queda definida antes de escalar páginas.
- No quedan assets o textos de plantilla visibles en la interfaz principal.
- El proyecto compila o, si aún no se ejecuta build, no contiene decisiones que bloqueen `next build`.
