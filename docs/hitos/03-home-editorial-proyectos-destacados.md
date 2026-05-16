# Hito 03 - Home editorial y proyectos destacados

## Descripción del objetivo

Reconstruir la página de inicio como la primera experiencia visual fuerte del sitio. El Home debe comunicar de inmediato el carácter de Savage: estudio creativo, branding, dirección visual, proyectos curados y lenguaje editorial.

Este hito debe recuperar la intención del Vite anterior: hero con presencia, subtítulo breve, grilla asimétrica de proyectos destacados, imágenes protagonistas, marquee editorial y ritmo de scroll cuidado.

## Tareas del hito

- Diseñar hero principal con un solo foco visual claro.
- Definir copy inicial corregido en UTF-8 y con tono editorial.
- Incorporar señales de autoridad disponibles: 10 años, 50 marcas, más de 12 sectores y NPS 70, si aportan al relato del Home.
- Presentar servicios principales de Savage sin saturar el primer viewport.
- Crear data inicial de proyectos destacados en un archivo reutilizable.
- Usar proyectos editoriales placeholder mientras no exista data final de clientes y casos reales.
- Construir grilla de proyectos basada en 12 columnas para desktop.
- Crear adaptación responsive de la grilla a tablet y mobile.
- Implementar tarjetas/items de proyecto con imagen, categoría, título y enlace.
- Agregar sección de servicios o manifiesto breve si refuerza la narrativa.
- Agregar marquee editorial solo si aporta ritmo y no comunica información crítica.
- Preparar imágenes con `next/image`, `alt` descriptivo y proporciones estables.

## Requerimientos técnicos

- Usar componentes Server para contenido estático.
- Usar componentes Client solo para animaciones de entrada, parallax o interacciones dependientes del navegador.
- Usar `next/image` para imágenes locales o remotas.
- Si se usan imágenes remotas, configurar `images.remotePatterns` en `next.config.ts`.
- Mantener datos de proyectos fuera del JSX principal.
- Evitar layout shift mediante tamaños, `fill` con contenedor estable o dimensiones conocidas.
- Preparar hooks o wrappers de animación con limpieza correcta de timelines y ScrollTriggers.

## Requerimientos funcionales

- El primer viewport comunica qué es el estudio y qué tipo de trabajo realiza.
- La página comunica que Savage es un estudio, no una landing genérica de producto.
- Los proyectos destacados son clicables y apuntan a rutas reales o preparadas para el hito de detalle.
- La grilla mantiene asimetría editorial en desktop y lectura clara en mobile.
- Las imágenes se sienten protagonistas, no decorativas.
- Los textos son breves, legibles y sin caracteres mal codificados.
- El marquee, si existe, no impide la lectura ni distrae del contenido principal.

## Definition of Done del hito 03

- Home ya no parece una plantilla ni una landing genérica.
- Hero, proyectos destacados y secciones editoriales respetan `.agents/rules.md`.
- Todos los proyectos destacados tienen título, categoría, imagen, `alt` y URL.
- La data placeholder está claramente modelada para ser reemplazada por proyectos reales.
- La página funciona visualmente en desktop, tablet y mobile.
- No hay textos solapados ni elementos que cambien de tamaño de forma brusca.
- Las imágenes no generan saltos de layout perceptibles.
- `yarn lint` pasa para los componentes y datos agregados.
