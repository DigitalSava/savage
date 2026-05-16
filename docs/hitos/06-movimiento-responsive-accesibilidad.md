# Hito 06 - Movimiento, transiciones, responsive y accesibilidad

## Descripción del objetivo

Pulir la capa de interacción y adaptación del sitio: scroll suave, animaciones de entrada, transiciones entre rutas, cursor, hover states, mobile y accesibilidad. Este hito convierte una interfaz estática correcta en una experiencia fluida y robusta.

El movimiento debe sentirse intencional: guiar la atención, dar continuidad y reforzar la identidad sin afectar lectura, rendimiento o usuarios sensibles al movimiento.

## Tareas del hito

- Integrar Lenis para scroll suave global si se decide mantenerlo.
- Sincronizar Lenis con GSAP ScrollTrigger de manera controlada.
- Implementar animaciones de entrada para hero, secciones y proyectos.
- Implementar parallax sutil en imágenes donde aporte profundidad.
- Crear transiciones entre rutas compatibles con App Router.
- Pulir la interacción del comparador Antes/Después tipo Squoosh: drag, touch, teclado, labels y respuesta visual.
- Añadir soporte para `prefers-reduced-motion`.
- Revisar hover states de links, botones, proyectos y formulario.
- Auditar responsive en desktop, tablet y mobile.
- Corregir solapamientos, textos que no caben y proporciones inestables.
- Revisar accesibilidad básica con teclado y estructura semántica.

## Requerimientos técnicos

- Encapsular GSAP, Lenis, listeners y cursores en Client Components.
- Limpiar timelines, ScrollTriggers, listeners y raf/tickers al desmontar.
- No convertir páginas completas en Client Components si solo una sección necesita animación.
- Evitar animar propiedades costosas cuando pueda usarse `transform` y `opacity`.
- Desactivar o reducir movimiento cuando `prefers-reduced-motion: reduce`.
- Mantener tamaños estables para boards, grillas, botones e imágenes.
- El comparador Antes/Después debe usar un control real accesible o una implementación equivalente con roles, labels y soporte de teclado.
- El handle del comparador debe poder moverse con pointer events, touch y flechas de teclado sin bloquear el scroll vertical en mobile.
- Evitar que animaciones oculten contenido crítico al cargar.

## Requerimientos funcionales

- El scroll se siente fluido sin romper la lectura.
- Las entradas visuales ayudan a entender el ritmo de la página.
- El sitio es usable por teclado.
- Los estados de foco son visibles.
- La experiencia mobile no es una versión rota del desktop.
- No hay dependencias críticas de hover en dispositivos touch.
- El comparador Antes/Después es comprensible sin instrucciones largas y funciona con mouse, touch y teclado.
- La navegación entre rutas se siente continua.

## Definition of Done del hito 06

- Las animaciones principales están implementadas con limpieza correcta.
- `prefers-reduced-motion` tiene comportamiento definido.
- Navbar, footer, Home, Proyectos, Nosotros, Contacto y detalles funcionan en mobile.
- No hay texto, botones o imágenes solapados en anchos comunes.
- El sitio puede recorrerse con teclado.
- El comparador Antes/Después se prueba en desktop y mobile, sin saltos de layout ni bloqueo accidental del scroll.
- El cursor personalizado no aparece de forma problemática en touch.
- `yarn lint` y `yarn build` pasan.
