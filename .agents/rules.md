# Reglas UX/UI del proyecto Savage

Estas reglas definen la jerarquía de diseño, interacción y experiencia que debe respetarse al modificar o extender este proyecto. Cualquier cambio visual, componente nuevo, página nueva o ajuste de animación debe seguir esta guía.

## 1. Principio general

El proyecto debe sentirse como un sitio editorial premium para un estudio creativo/de branding. La experiencia debe ser sobria, visual, fluida y elegante.

Priorizar siempre:

1. Claridad del contenido.
2. Jerarquía visual.
3. Ritmo editorial.
4. Movimiento con intención.
5. Consistencia de marca.
6. Rendimiento y accesibilidad.

No agregar elementos decorativos sin función clara.

## 2. Jerarquía visual

La jerarquía debe construirse con escala, espacio, contraste y ritmo.

### Niveles principales

| Nivel | Uso | Tratamiento visual |
| --- | --- | --- |
| Nivel 1 | Hero, título principal de página | Tipografía serif, tamaño grande, mucho aire alrededor. |
| Nivel 2 | Títulos de secciones | Serif o sans según contexto, peso medio, separación clara. |
| Nivel 3 | Títulos de proyectos/cards | Sans, tamaño medio, lectura rápida. |
| Nivel 4 | Categorías, labels, metadata | Sans pequeña, color muted. |
| Nivel 5 | Texto legal/secundario | Tamaño reducido, bajo contraste controlado. |

### Reglas

- El hero debe ser el foco principal del primer viewport.
- No competir con el título principal usando otros textos demasiado grandes cerca.
- Mantener suficiente espacio vertical entre secciones.
- Evitar layouts saturados; este diseño respira.
- Usar `clamp()` para títulos grandes cuando sea necesario.
- No usar más de un gran gesto visual por sección.

## 3. Tipografía

Fuentes actuales:

- `Inter`: texto funcional, navegación, formularios, categorías y contenido informativo.
- `Playfair Display`: titulares editoriales, hero y frases de alto impacto.

Reglas:

- Usar `Playfair Display` solo para momentos editoriales o jerárquicos.
- Usar `Inter` para lectura, navegación e interacción.
- No mezclar demasiados pesos en la misma sección.
- Evitar letter-spacing negativo en elementos compactos.
- Los textos deben caber correctamente en mobile y desktop.
- No usar texto gigante dentro de cards o paneles pequeños.

## 4. Color y contraste

Paleta base:

- Fondo principal: negro.
- Texto principal: blanco.
- Texto secundario: gris.
- Bordes: gris oscuro.

Reglas:

- Mantener la estética monocromática como base.
- Usar el color principalmente a través de imágenes, no de UI decorativa.
- No introducir gradientes, blobs, orbs ni fondos decorativos ajenos al estilo.
- Mantener contraste suficiente entre texto y fondo.
- Los estados hover deben sentirse sutiles, no ruidosos.

## 5. Layout y composición

El sitio usa un lenguaje editorial basado en grillas, imágenes grandes y asimetría controlada.

Reglas:

- Respetar la grilla de 12 columnas en secciones de portfolio.
- Usar composiciones asimétricas para proyectos destacados.
- Evitar cards dentro de cards.
- No convertir secciones completas en tarjetas flotantes.
- Los contenedores deben tener padding lateral consistente.
- Mantener una separación generosa entre bloques visuales.
- Las imágenes deben tener protagonismo real y no sentirse decorativas.

## 6. Navegación

La navegación debe ser simple, fija y discreta.

Reglas:

- Mantener el navbar fijo en la parte superior.
- No sobrecargar el navbar con demasiados enlaces.
- Los enlaces principales deben seguir esta prioridad:
  - Inicio/logo
  - Proyectos
  - Nosotros
  - Contacto
- Si se agrega estado activo, debe ser sutil.
- En mobile, usar un menú claro y accesible si la navegación no cabe.
- No ocultar rutas principales detrás de interacciones poco evidentes.

## 7. Componentes

Todo componente nuevo debe cumplir:

- Tener una responsabilidad clara.
- Respetar las variables globales de color y tipografía.
- Ser reutilizable si representa un patrón repetido.
- No duplicar lógica visual ya existente.
- No incluir estilos inline extensos si el patrón se repite.
- Mantener nombres de clases semánticos.

Componentes esperados:

- `Navbar`
- `Footer`
- `Layout`
- Tarjetas o items de proyecto
- Bloques de contenido editorial
- Formularios simples

## 8. Imágenes y assets

Las imágenes son parte central de la dirección visual.

Reglas:

- Usar imágenes de buena resolución.
- Evitar imágenes oscuras, borrosas o genéricas si el usuario debe inspeccionar el trabajo.
- Mantener `object-fit: cover` cuando el contenedor tenga proporciones fijas.
- Siempre definir `alt` descriptivo.
- Optimizar imágenes antes de producción.
- Si se agregan assets locales, colocarlos en una estructura clara dentro de `src/assets`.

## 9. Animaciones

Las animaciones deben reforzar la experiencia, no distraer.

Librerías actuales:

- GSAP
- ScrollTrigger
- Framer Motion
- Lenis
- CSS animations

### Reglas generales

- Toda animación debe tener intención: entrada, continuidad, foco o respuesta.
- Evitar animaciones excesivamente rápidas o agresivas.
- Mantener curvas suaves como `power3.out`, `power4.out` o `easeInOut`.
- No animar demasiados elementos al mismo tiempo.
- Limpiar listeners, timelines y ScrollTriggers al desmontar componentes.
- Considerar `prefers-reduced-motion` para usuarios sensibles al movimiento.

### Transiciones de página

Mantener una transición suave entre rutas:

- Opacidad de 0 a 1.
- Blur leve de entrada/salida.
- Duración aproximada: `0.3s` a `0.5s`.
- Scroll al inicio después del cambio de página.

### Scroll y parallax

Reglas:

- Usar Lenis para mantener scroll suave global.
- Sincronizar ScrollTrigger con Lenis.
- El parallax debe ser sutil.
- Evitar movimientos que rompan la lectura.
- No depender del parallax para entender contenido importante.

### Hover

Reglas:

- Hover de enlaces: opacidad sutil.
- Hover de proyectos: zoom suave de imagen.
- El cursor personalizado puede cambiar de tamaño sobre elementos interactivos.
- No usar hover como único indicador de información importante.

### Marquee

Reglas:

- Usar marquee solo para mensajes editoriales o noticias de marca.
- Mantener velocidad lenta y lectura posible.
- Evitar usar marquee para contenido crítico.

## 10. Cursor personalizado

El cursor forma parte de la identidad interactiva.

Reglas:

- Debe seguir al mouse con suavidad.
- Debe usar `mix-blend-mode: difference`.
- Debe crecer en elementos interactivos.
- No debe bloquear clicks ni selección de contenido.
- En mobile/touch puede ocultarse.

## 11. Formularios

Los formularios deben ser limpios y directos.

Reglas:

- Campos con borde inferior o tratamiento mínimo.
- Inputs legibles sobre fondo oscuro.
- Placeholder claro.
- Estados de focus visibles.
- Validaciones visibles y comprensibles.
- Botón principal con contraste alto.
- No agregar formularios largos sin dividir la experiencia.

## 12. Responsive

Toda nueva sección debe funcionar en desktop, tablet y mobile.

Reglas:

- Revisar layouts en anchos pequeños.
- Convertir grillas complejas en una columna cuando sea necesario.
- Evitar columnas de texto demasiado estrechas.
- El navbar debe seguir siendo usable.
- El footer debe apilarse correctamente en mobile.
- Las imágenes deben conservar proporciones profesionales.
- No permitir solapamientos de texto, botones o imágenes.

## 13. Accesibilidad

Reglas mínimas:

- Usar estructura semántica correcta: `main`, `section`, `nav`, `footer`, `h1`, `h2`.
- Mantener un solo `h1` principal por página.
- Agregar `alt` útil en imágenes.
- Los enlaces deben tener texto comprensible.
- Los botones deben ser botones reales cuando ejecuten acciones.
- Mantener focus visible para teclado.
- No depender solo del color para comunicar estados.
- Respetar preferencias de reducción de movimiento cuando sea posible.

## 14. Contenido y tono

El tono debe ser editorial, claro y seguro.

Reglas:

- Textos breves, con intención.
- Evitar párrafos largos en zonas visuales.
- Las categorías de proyectos deben ser concretas.
- No usar textos genéricos si se puede describir valor real.
- Corregir siempre caracteres mal codificados.
- Guardar archivos en UTF-8.

## 15. Tailwind, código y mantenimiento

Reglas:

- Usar siempre Tailwind para estilos visuales.
- No escribir CSS personalizado. `globals.css` debe limitarse a la importación/configuración mínima requerida por Tailwind si el framework la necesita.
- Usar patrones DRY y refactorizar duplicación apenas se detecte.
- Usar componentes funcionales.
- Mantener componentes pequeños; ningún componente debe exceder 170 líneas.
- Usar hooks solo donde sean necesarios.
- Evitar lógica compleja dentro del JSX.
- Extraer datos repetidos a arreglos o archivos de data.
- Crear interfaces y types en archivos separados dentro de una carpeta de tipado. No definir types dentro de componentes, páginas o archivos de data.
- Extraer lógica de negocio a funciones puras en archivos `utils` o `services`.
- Usar nombres descriptivos y semánticos para variables, funciones y componentes.
- Evitar funciones anidadas profundamente; máximo 2 niveles de anidación.
- Priorizar composición sobre herencia.
- Separar responsabilidades: cada función debe hacer una sola cosa.
- Usar constantes para valores mágicos y configuración.
- Escribir código autodocumentado con nombres claros antes que comentarios extensos.
- Documentar funciones complejas con comentarios breves y claros.
- Usar TypeScript estricto, evitar `any` y `as` cuando sea posible.
- Mantener funciones puras cuando sea posible y evitar efectos secundarios innecesarios.
- Reutilizar componentes existentes antes de crear nuevos.
- Agrupar imports: externos primero, luego internos, ordenados alfabéticamente.
- Evitar dependencias circulares entre módulos.
- Preferir funciones pequeñas y específicas sobre funciones grandes y genéricas.
- Evitar mutaciones directas; usar inmutabilidad cuando sea posible.
- Validar datos de entrada en funciones críticas.
- No dejar código de plantilla sin uso.
- Antes de entregar, ejecutar:

```bash
yarn lint
yarn build
```

## 16. Criterios de aceptación UX/UI

Antes de aprobar un cambio visual, verificar:

- La jerarquía del contenido es evidente.
- El primer viewport comunica claramente la sección.
- La navegación sigue siendo simple.
- Las animaciones son fluidas y no distraen.
- No hay textos solapados.
- El diseño funciona en mobile.
- Los estados hover/focus existen donde corresponde.
- La estética sigue siendo editorial, oscura y premium.
- No se rompieron rutas ni transiciones.
- El build pasa correctamente.

## 17. Lo que no se debe hacer

- No agregar estilos visuales que parezcan de landing genérica.
- No usar cards decorativas innecesarias.
- No agregar gradientes llamativos sin justificación de marca.
- No sobrecargar la pantalla con iconos.
- No usar animaciones por moda.
- No introducir nuevas librerías UI sin necesidad real.
- No romper el scroll suave ni las transiciones de página.
- No dejar textos con mala codificación.
- No sacrificar legibilidad por estética.

## 18. Prioridad al tomar decisiones

Cuando haya duda, decidir en este orden:

1. Usabilidad.
2. Legibilidad.
3. Consistencia visual.
4. Fluidez de interacción.
5. Impacto estético.
6. Facilidad de mantenimiento.

La experiencia debe sentirse diseñada, no solamente decorada.
