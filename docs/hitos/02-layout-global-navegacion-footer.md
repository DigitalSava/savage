# Hito 02 - Layout global, navegación, footer y shell interactivo

## Descripción del objetivo

Reconstruir el marco global del sitio: navegación fija, footer editorial, contenedor principal y piezas interactivas compartidas. Este hito define la experiencia persistente que acompaña todas las rutas.

La navegación debe sentirse discreta y premium, inspirada en la referencia visual de After: marca clara, enlaces principales, cambio de idioma si aplica y presencia sobria sobre fondo oscuro o imágenes.

## Tareas del hito

- Crear componentes globales para `Navbar`, `Footer` y shell de página.
- Definir enlaces principales: Inicio/logo, Proyectos, Nosotros y Contacto.
- Evaluar si `Shop` queda fuera, entra como ruta futura o aparece solo si hay contenido real.
- Implementar estado activo sutil para rutas principales.
- Preparar menú mobile accesible si los enlaces no caben correctamente.
- Crear footer con llamada editorial de contacto, ubicaciones, correos, enlaces sociales y legales.
- Crear componente cliente para cursor personalizado si se mantiene como parte de la identidad.
- Preparar integración futura de Lenis y transiciones sin convertir todo el layout en Client Component.

## Requerimientos técnicos

- Usar `next/link` para navegación interna.
- Mantener el Root Layout mayormente como Server Component.
- Aislar cursor, menú mobile y efectos con `"use client"` en componentes específicos.
- Evitar `window`, `document`, GSAP o Lenis en componentes de servidor.
- Mantener estructura semántica: `nav`, `main`, `footer`.
- Garantizar foco visible y navegación por teclado en links y botones.
- No usar cards decorativas para navbar o footer.

## Requerimientos funcionales

- El usuario puede navegar entre las rutas principales desde cualquier página.
- El navbar permanece fijo y no bloquea contenido crítico.
- En mobile, la navegación sigue siendo clara y accionable.
- El footer comunica contacto y presencia del estudio sin sobrecargar la página.
- El cursor personalizado no bloquea clicks, selección de texto ni navegación.
- El layout conserva el estilo editorial oscuro, sobrio y visual.

## Definition of Done del hito 02

- Navbar y footer existen como componentes reutilizables.
- Todas las rutas principales tienen enlaces internos funcionales.
- El estado activo no rompe la estética sobria.
- La navegación funciona con mouse, teclado y mobile.
- Cursor personalizado, si se implementa, se oculta o se degrada correctamente en dispositivos touch.
- No hay solapamientos entre navbar, contenido y footer en desktop ni mobile.
- `yarn lint` no reporta errores nuevos relacionados con estos componentes.

