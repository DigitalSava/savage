# Hito 07 - Contenido, SEO, assets y preparación editorial

## Descripción del objetivo

Preparar el sitio para verse y leerse como una pieza de producción: contenido final o semi-final, metadata por página, imágenes optimizadas, estructura editorial consistente y eliminación de residuos de plantilla o migración.

Este hito evita que el proyecto técnicamente funcione pero todavía se sienta provisional.

## Tareas del hito

- Corregir todos los textos con problemas de codificación.
- Revisar tono, longitud y jerarquía de copies.
- Preparar contenido en español e inglés, manteniendo consistencia de tono entre idiomas.
- Completar metadata por ruta: título, descripción y Open Graph básico.
- Definir estrategia de favicon, iconos y preview social.
- Reemplazar assets de plantilla por assets del proyecto.
- Optimizar imágenes locales o configurar dominios remotos con precisión.
- Añadir `alt` descriptivo a todas las imágenes relevantes.
- Revisar consistencia de categorías, servicios, años y nombres de proyectos.
- Validar que los servicios del sitio coincidan con la presentación institucional de Savage.
- Preparar sitemap y robots si el sitio queda listo para indexación.

## Requerimientos técnicos

- Usar Metadata API de Next.js para metadata global y por ruta.
- Definir estrategia técnica de internacionalización antes de duplicar contenido: segmentos por idioma, diccionarios o estructura equivalente.
- Usar `next/image` con dimensiones, `fill` controlado o imports estáticos.
- Configurar `remotePatterns` solo para dominios realmente usados.
- Guardar documentos y código en UTF-8.
- No dejar archivos de plantilla sin uso si afectan percepción o mantenimiento.
- Evitar cargar imágenes remotas genéricas si se necesitan piezas inspeccionables.

## Requerimientos funcionales

- El sitio comunica una identidad coherente en todas las rutas.
- El usuario puede entender la propuesta de Savage en español e inglés.
- Los textos no tienen caracteres rotos.
- Al compartir una URL, el título y descripción son correctos.
- Las imágenes tienen sentido dentro de cada proyecto o sección.
- Los proyectos se leen como casos editoriales, no como placeholders.
- La navegación y los nombres de secciones son consistentes.

## Definition of Done del hito 07

- No quedan textos con mojibake o codificación incorrecta.
- No quedan logos, links o copies visibles de `create-next-app`.
- Cada ruta principal tiene metadata coherente.
- La estrategia bilingüe está implementada o claramente preparada para implementarse sin reescribir las páginas.
- Todas las imágenes visibles tienen `alt`.
- Los assets de plantilla fueron eliminados o quedaron fuera de uso visible.
- `yarn lint` y `yarn build` pasan.
