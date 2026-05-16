# Hito 08 - Validación final, performance y entrega

## Descripción del objetivo

Cerrar la migración con una revisión integral de calidad: rutas, build, lint, responsive, performance percibida, accesibilidad básica, enlaces, formularios, imágenes y comparación visual con las referencias.

Este hito debe dejar el proyecto listo para demo, revisión de cliente o despliegue.

## Tareas del hito

- Ejecutar `yarn lint`.
- Ejecutar `yarn build`.
- Revisar todas las rutas principales y dinámicas.
- Validar navegación desde navbar, footer, Home y tarjetas de proyecto.
- Revisar desktop, tablet y mobile con screenshots o inspección visual.
- Probar formulario de contacto en estados normal, error, loading y éxito.
- Validar 404 de proyecto inexistente.
- Revisar contraste, foco visible y navegación por teclado.
- Revisar performance percibida: imágenes, animaciones, layout shift y carga inicial.
- Comparar dirección visual contra `.agents/rules.md`, After y despliegue anterior de Savage.
- Documentar pendientes reales si algo queda fuera de alcance.

## Requerimientos técnicos

- El build de Next.js debe completar correctamente.
- No deben quedar warnings críticos de lint o TypeScript.
- Las rutas dinámicas deben resolverse sin errores en producción.
- Las imágenes remotas deben estar permitidas por `next.config.ts`.
- Las animaciones no deben romper hidratación ni navegación.
- El sitio debe poder ejecutarse con `yarn dev` y compilar con `yarn build`.

## Requerimientos funcionales

- El sitio se puede recorrer completo sin enlaces rotos.
- La experiencia visual se siente editorial, oscura, premium y fluida.
- El contenido principal carga de forma estable.
- Mobile conserva jerarquía y navegación.
- El formulario tiene comportamiento verificable.
- Los detalles de proyecto completan el flujo de portfolio.

## Definition of Done del hito 08

- `yarn lint` pasa.
- `yarn build` pasa.
- Todas las rutas principales funcionan: `/`, `/proyectos`, detalle de proyecto, `/nosotros`, `/contacto`.
- No hay enlaces internos rotos detectados en navegación manual.
- No hay elementos solapados en los viewports revisados.
- La comparación visual confirma alineación con la dirección editorial definida.
- Queda una lista corta y honesta de pendientes, solo si existen.

