# QA hito 08 - Validación final, performance y entrega

Fecha de revisión: 2026-05-13

## Validaciones técnicas

- `npm run lint`: pasa sin errores.
- `npm run build`: pasa sin errores.
- Build de Next.js genera correctamente:
  - `/`
  - `/_not-found`
  - `/api/contact`
  - `/contacto`
  - `/icon`
  - `/nosotros`
  - `/opengraph-image`
  - `/proyectos`
  - `/proyectos/[slug]`
  - `/robots.txt`
  - `/sitemap.xml`

## Rutas revisadas en producción local

Servidor de prueba: `next start` con `PORT=3010`.

- `/`: 200
- `/proyectos`: 200
- `/proyectos/origen-vivo`: 200
- `/proyectos/no-existe`: 404
- `/nosotros`: 200
- `/contacto`: 200
- `/robots.txt`: 200
- `/sitemap.xml`: 200

Rutas dinámicas completas:

- `/proyectos/origen-vivo`: 200
- `/proyectos/casa-lima`: 200
- `/proyectos/norte-studio`: 200
- `/proyectos/terra-lab`: 200
- `/proyectos/lumbre`: 200
- `/proyectos/atlas-social`: 200

## Formulario de contacto

Endpoint: `/api/contact`.

- Payload inválido: devuelve 400 con errores por campo.
- Payload válido sin `N8N_CONTACT_WEBHOOK_URL`: devuelve 503 con mensaje de configuración pendiente.
- Payload válido con webhook mock local: devuelve 200 con mensaje de éxito.

## Revisión de código y contenido

- No se detectan textos con mojibake en `src`, `public` o `README.md`.
- No quedan referencias visibles a assets de plantilla `create-next-app` en `src`, `public` o `README.md`.
- No hay componentes `.tsx` sobre 170 líneas.
- Los assets visibles están concentrados en `public/projects`.
- Todas las imágenes renderizadas desde componentes usan `alt` descriptivo.
- Los detalles de proyecto usan un solo `main` semántico que envuelve todo el caso.

## Performance y accesibilidad

- El build prerenderiza rutas estáticas y genera SSG para proyectos.
- Las imágenes locales se sirven con `next/image`.
- El movimiento usa `prefers-reduced-motion` para reducir animaciones.
- Lenis, GSAP ScrollTrigger, listeners y cursor tienen limpieza al desmontar.
- El cursor personalizado se limita a puntero fino y queda fuera de touch.
- Existe enlace de salto a contenido principal.
- Los controles del comparador usan pointer events y `input type="range"` accesible.

## Pendientes reales antes de producción

- Configurar `N8N_CONTACT_WEBHOOK_URL` real en el entorno de despliegue.
- Reemplazar links sociales genéricos por perfiles oficiales de Savage cuando estén definidos.
- Sustituir proyectos editoriales placeholder por casos reales finales cuando el estudio entregue material definitivo.
