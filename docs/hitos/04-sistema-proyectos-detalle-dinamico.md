# Hito 04 - Sistema de proyectos y detalle dinámico

## Descripción del objetivo

Construir el sistema completo de proyectos: listado editorial, filtros o agrupaciones si aportan valor, y páginas de detalle dinámicas para resolver el pendiente del proyecto Vite anterior, donde los enlaces apuntaban a `/proyecto/:id` sin ruta existente.

El objetivo es que cada proyecto deje de ser una tarjeta aislada y se convierta en una pieza navegable con narrativa, imágenes, metadata, material gráfico, comparación Antes/Después y relación con otros trabajos.

## Tareas del hito

- Crear modelo de datos para proyectos: slug, título, categoría, año, cliente, resumen, imágenes, servicios, contenido de detalle y comparaciones Antes/Después.
- Cargar proyectos iniciales como data editorial placeholder, preparados para reemplazo por casos reales.
- Crear ruta `/proyectos`.
- Crear ruta dinámica `/proyectos/[slug]` o `/proyecto/[slug]`, eligiendo una convención y usándola en todo el sitio.
- Construir listado de proyectos con grilla editorial.
- Crear página de detalle con hero, metadata, descripción, galería de material gráfico y navegación entre proyectos.
- Crear sección de material gráfico por proyecto: logos, mockups, piezas de redes, packaging, web, fotografía, aplicaciones de marca o piezas impresas según aplique.
- Crear módulo Antes/Después tipo Squoosh para comparar visualmente el estado previo contra el resultado final.
- Definir estructura de datos para una o varias comparaciones por proyecto, incluyendo título, imagen anterior, imagen posterior, textos `alt` y contexto breve.
- Agregar estado de proyecto no encontrado con `not-found.tsx` si aplica.
- Preparar `generateStaticParams` si los proyectos vienen de data local.
- Revisar rutas antiguas para evitar enlaces rotos.

## Requerimientos técnicos

- Usar segmentos dinámicos de App Router con carpeta `[slug]`.
- En Next.js actual, tratar `params` como valor async cuando corresponda según la documentación local.
- Mantener la data en un módulo tipado y reutilizable.
- Usar Server Components para renderizar data estática.
- Usar Client Components solo en galerías interactivas, comparador Antes/Después, animaciones o elementos con estado.
- Implementar `notFound()` para slugs inexistentes.
- Usar `next/image` y contenedores con proporciones estables.
- Implementar el comparador con imágenes superpuestas, recorte controlado por porcentaje y un control draggable accesible.
- Mantener las imágenes de comparación con la misma proporción visual para que la lectura Antes/Después sea precisa.
- Evitar dependencias pesadas para el comparador si se puede resolver con React, pointer events, CSS y `next/image`.

## Requerimientos funcionales

- El usuario puede entrar desde Home a un proyecto destacado.
- El usuario puede ver todos los proyectos desde `/proyectos`.
- Cada proyecto tiene una URL compartible y semántica.
- Aunque la data inicial sea editorial, la estructura debe servir para proyectos reales sin refactor fuerte.
- La página de detalle comunica claramente cliente, categoría, año y alcance.
- La página de detalle muestra material gráfico suficiente para entender el sistema visual del proyecto.
- El módulo Antes/Después permite comparar claramente la versión previa y la versión final, con interacción similar a Squoosh.
- La navegación permite volver a proyectos o avanzar a otro proyecto.
- No existen enlaces a rutas no implementadas.

## Definition of Done del hito 04

- `/proyectos` está implementada y enlazada desde el navbar.
- Cada proyecto destacado del Home abre una página de detalle real.
- Los slugs inválidos muestran una experiencia 404 controlada.
- El modelo de datos es tipado y no duplica contenido entre Home y listado.
- El detalle de proyecto incluye galería de material gráfico.
- Al menos un proyecto de ejemplo incluye una comparación Antes/Después funcional.
- El comparador permite arrastrar el divisor, funciona en touch y conserva labels claros de “Antes” y “Después”.
- Las imágenes tienen `alt` útil y no rompen layout.
- `yarn lint` y `yarn build` pasan.
