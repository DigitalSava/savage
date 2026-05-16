# Documento de desarrollo del proyecto Savage

## 1. Resumen del proyecto

`savage` es una aplicación web desarrollada con React, TypeScript y Vite. El proyecto implementa un sitio visual para un estudio creativo/de branding llamado "After", con navegación por secciones, páginas internas, grilla editorial de proyectos, scroll suavizado, cursor personalizado y varias animaciones de entrada, desplazamiento y hover.

El enfoque del desarrollo fue crear una experiencia sobria, oscura y muy visual, apoyada en tipografía editorial, imágenes grandes, transiciones fluidas y microinteracciones. La aplicación está pensada como una landing/sitio corporativo con las siguientes secciones principales:

- Inicio
- Proyectos
- Nosotros
- Contacto

## 2. Tecnologías principales

El proyecto fue construido con las siguientes tecnologías:

| Tecnología | Uso dentro del proyecto |
| --- | --- |
| React | Construcción de la interfaz con componentes reutilizables. |
| TypeScript | Tipado del código fuente y mayor seguridad durante el desarrollo. |
| Vite | Servidor de desarrollo, empaquetado y configuración rápida del frontend. |
| React Router DOM | Manejo de rutas internas de la aplicación. |
| GSAP | Animaciones avanzadas, efectos de scroll, cursor personalizado y entradas visuales. |
| ScrollTrigger | Plugin de GSAP para animaciones sincronizadas con el scroll. |
| Framer Motion | Transiciones entre páginas mediante `AnimatePresence` y `motion.main`. |
| Lenis | Scroll suave global de la aplicación. |
| Lucide React | Iconos SVG listos para React. |
| CSS global | Sistema visual, layout, grillas, hover states, marquee y responsive base. |

## 3. Paquetes instalados

Los paquetes están definidos en `package.json`.

### Dependencias de producción

| Paquete | Versión | Función |
| --- | --- | --- |
| `react` | `^19.2.0` | Librería principal para construir la UI. |
| `react-dom` | `^19.2.0` | Renderizado de React en el DOM. |
| `react-router-dom` | `^7.13.0` | Sistema de navegación y rutas. |
| `framer-motion` | `^12.34.2` | Animaciones declarativas para transiciones de página. |
| `gsap` | `^3.14.2` | Animaciones imperativas de alta precisión. |
| `lenis` | `^1.3.17` | Scroll suave. |
| `lucide-react` | `^0.575.0` | Iconos para componentes, actualmente usado en el footer. |

### Dependencias de desarrollo

| Paquete | Versión | Función |
| --- | --- | --- |
| `vite` | `^7.3.1` | Build tool y dev server. |
| `@vitejs/plugin-react` | `^5.1.1` | Integración de React con Vite. |
| `typescript` | `~5.9.3` | Compilación y validación de TypeScript. |
| `eslint` | `^9.39.1` | Revisión estática del código. |
| `typescript-eslint` | `^8.48.0` | Reglas ESLint para TypeScript. |
| `eslint-plugin-react-hooks` | `^7.0.1` | Validación de reglas de hooks de React. |
| `eslint-plugin-react-refresh` | `^0.4.24` | Reglas para Fast Refresh con Vite. |
| `@types/react` | `^19.2.7` | Tipos de React. |
| `@types/react-dom` | `^19.2.3` | Tipos de React DOM. |
| `@types/node` | `^24.10.1` | Tipos de Node.js para configuración. |
| `globals` | `^16.5.0` | Variables globales para ESLint. |
| `@eslint/js` | `^9.39.1` | Configuraciones base de ESLint. |

## 4. Scripts disponibles

El proyecto define los siguientes comandos:

```bash
yarn dev
```

Inicia el servidor de desarrollo de Vite.

```bash
yarn build
```

Ejecuta la compilación de TypeScript con `tsc -b` y luego genera el build de producción con Vite.

```bash
yarn lint
```

Ejecuta ESLint sobre el proyecto.

```bash
yarn preview
```

Levanta una vista previa local del build generado.

## 5. Estructura del proyecto

```text
savage/
├─ public/
│  └─ vite.svg
├─ src/
│  ├─ assets/
│  │  └─ react.svg
│  ├─ components/
│  │  ├─ Footer.tsx
│  │  ├─ Layout.tsx
│  │  └─ Navbar.tsx
│  ├─ pages/
│  │  ├─ Contacto.tsx
│  │  ├─ Home.tsx
│  │  ├─ Nosotros.tsx
│  │  └─ Proyectos.tsx
│  ├─ App.css
│  ├─ App.tsx
│  ├─ index.css
│  └─ main.tsx
├─ eslint.config.js
├─ index.html
├─ package.json
├─ tsconfig.app.json
├─ tsconfig.json
├─ tsconfig.node.json
├─ vite.config.ts
└─ yarn.lock
```

## 6. Configuración base

### Vite

El archivo `vite.config.ts` configura Vite con el plugin oficial de React:

```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})
```

Esta configuración permite usar JSX/TSX, Fast Refresh y el pipeline de desarrollo de Vite.

### TypeScript

La configuración principal está dividida en:

- `tsconfig.json`: archivo raíz con referencias.
- `tsconfig.app.json`: configuración para el código de la aplicación.
- `tsconfig.node.json`: configuración para archivos de entorno Node, como `vite.config.ts`.

El proyecto usa reglas estrictas como:

- `strict: true`
- `noUnusedLocals: true`
- `noUnusedParameters: true`
- `noFallthroughCasesInSwitch: true`
- `noUncheckedSideEffectImports: true`

Esto ayuda a detectar errores antes del build.

### ESLint

El archivo `eslint.config.js` usa configuración plana de ESLint e incluye:

- Reglas recomendadas de JavaScript.
- Reglas recomendadas de TypeScript.
- Reglas de React Hooks.
- Reglas de React Refresh para Vite.
- Ignora la carpeta `dist`.

## 7. Punto de entrada de la aplicación

El archivo `src/main.tsx` monta la aplicación en el elemento `#root` definido en `index.html`:

```tsx
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

Se usa `StrictMode` para activar validaciones adicionales de React durante el desarrollo.

## 8. Sistema de rutas

El archivo `src/App.tsx` define el enrutamiento principal con `react-router-dom`.

Rutas implementadas:

| Ruta | Componente | Descripción |
| --- | --- | --- |
| `/` | `Home` | Página de inicio con hero, proyectos destacados y marquee. |
| `/proyectos` | `Proyectos` | Página de listado de proyectos. |
| `/nosotros` | `Nosotros` | Página institucional del estudio. |
| `/contacto` | `Contacto` | Página con formulario de contacto. |

Todas las rutas viven dentro del componente `Layout`, que contiene navbar, footer, cursor personalizado, scroll suave y transiciones globales.

## 9. Componentes principales

### `Layout.tsx`

Es el componente estructural más importante. Sus responsabilidades son:

- Renderizar `Navbar`.
- Renderizar la página activa con `useOutlet`.
- Renderizar `Footer`.
- Controlar el cursor personalizado.
- Inicializar Lenis para el scroll suave.
- Sincronizar Lenis con GSAP ScrollTrigger.
- Aplicar transiciones entre rutas con Framer Motion.

### `Navbar.tsx`

Contiene la navegación fija superior:

- Logo SVG simple.
- Enlaces a Proyectos, Nosotros y Contacto.
- Enlace de idioma `En`.

La barra usa estilos globales de `index.css`, incluyendo posición fija, mezcla visual con `mix-blend-mode: difference` y navegación centrada.

### `Footer.tsx`

Contiene:

- Mensaje principal de contacto.
- Datos de ubicación en Lima y Barcelona.
- Correos enlazados con `mailto`.
- Icono `ArrowUpRight` de `lucide-react`.
- Enlaces legales y sociales.

## 10. Páginas desarrolladas

### Home

`src/pages/Home.tsx` es la pantalla más completa del proyecto. Incluye:

- Hero principal con el texto "Somos After".
- Subtítulo descriptivo.
- Grilla de seis proyectos destacados.
- Imágenes externas desde Unsplash.
- Animaciones iniciales con GSAP.
- Animaciones por scroll con ScrollTrigger.
- Efecto parallax en imágenes.
- Marquee horizontal con texto editorial.

La data de proyectos está definida localmente en un arreglo `projects`, con:

- `id`
- `title`
- `category`
- `img`

### Proyectos

`src/pages/Proyectos.tsx` muestra:

- Título "Todos los Proyectos".
- Texto introductorio.
- Dos tarjetas visuales de ejemplo.
- Animación de entrada con GSAP.

Actualmente usa contenido placeholder para los proyectos internos.

### Nosotros

`src/pages/Nosotros.tsx` muestra:

- Título institucional.
- Texto sobre el estudio.
- Imagen de referencia externa desde Unsplash.
- Layout de dos columnas.
- Animación de entrada con GSAP.

### Contacto

`src/pages/Contacto.tsx` incluye:

- Título "Hablemos".
- Texto introductorio.
- Formulario visual con campos de nombre, email y mensaje.
- Botón de envío.
- Animación de entrada con GSAP.

El formulario actualmente es visual: no tiene lógica de envío, validación ni integración con backend.

## 11. Sistema visual y estilos

Los estilos principales están en `src/index.css`.

### Variables CSS

Se definieron variables globales:

```css
:root {
  --bg-color: #000000;
  --text-color: #ffffff;
  --text-muted: #888888;
  --font-sans: 'Inter', sans-serif;
  --font-serif: 'Playfair Display', serif;
}
```

Estas variables centralizan:

- Color de fondo.
- Color de texto principal.
- Color de texto secundario.
- Tipografía sans.
- Tipografía serif.

### Tipografías

Se importan fuentes desde Google Fonts:

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&display=swap');
```

Uso previsto:

- `Inter`: textos generales, navegación, categorías y formulario.
- `Playfair Display`: titulares grandes y elementos editoriales.

### Paleta visual

La interfaz usa una paleta principalmente monocromática:

- Fondo negro.
- Texto blanco.
- Texto secundario gris.
- Bordes gris oscuro.

Esta decisión refuerza una estética editorial, sofisticada y centrada en las imágenes.

### Layout de proyectos

La sección de proyectos usa una grilla de 12 columnas:

```css
.projects-container {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 2rem;
}
```

Cada proyecto ocupa diferentes columnas y alturas mediante `nth-child`, creando una composición editorial asimétrica:

- Proyecto 1: columnas 1 a 9, altura 70vh.
- Proyecto 2: columnas 9 a 13, altura 70vh.
- Proyecto 3: columnas 1 a 5, altura 60vh.
- Proyecto 4: columnas 5 a 13, altura 60vh.
- Proyecto 5: columnas 1 a 7, altura 80vh.
- Proyecto 6: columnas 7 a 13, altura 80vh.

## 12. Animaciones implementadas

El proyecto combina tres fuentes de animación:

- GSAP para animaciones imperativas.
- ScrollTrigger para animaciones dependientes del scroll.
- Framer Motion para transiciones entre rutas.
- CSS puro para marquee y hover.

### 12.1 Cursor personalizado

Archivo: `src/components/Layout.tsx`

Se crea un `div` con clase `.custom-cursor` y referencia `cursorRef`.

El cursor sigue la posición del mouse con GSAP:

```ts
gsap.to(cursorRef.current, {
  x: e.clientX,
  y: e.clientY,
  duration: 0.1,
  ease: 'power3.out',
});
```

Comportamiento:

- El cursor es un círculo blanco fijo.
- Usa `mix-blend-mode: difference` para generar contraste sobre fondos oscuros o claros.
- En hover sobre enlaces, botones o `.project-item`, cambia a estado `.hovering`.
- En estado hover aumenta de tamaño a 60px, se vuelve transparente y muestra borde blanco.

CSS relacionado:

```css
.custom-cursor {
  position: fixed;
  width: 20px;
  height: 20px;
  background-color: white;
  border-radius: 50%;
  pointer-events: none;
  mix-blend-mode: difference;
}

.custom-cursor.hovering {
  width: 60px;
  height: 60px;
  background-color: transparent;
  border: 1px solid white;
}
```

### 12.2 Scroll suave con Lenis

Archivo: `src/components/Layout.tsx`

Se inicializa Lenis con:

```ts
const lenis = new Lenis({
  lerp: 0.08,
  wheelMultiplier: 1.2
});
```

Configuración:

- `lerp: 0.08`: suaviza la interpolación del scroll.
- `wheelMultiplier: 1.2`: ajusta la sensibilidad de la rueda del mouse.

Lenis se sincroniza con ScrollTrigger:

```ts
lenis.on('scroll', ScrollTrigger.update);
```

También se conecta al ticker de GSAP:

```ts
gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});
```

Esto permite que las animaciones por scroll se actualicen de forma coordinada con el scroll suavizado.

### 12.3 Transiciones entre páginas con Framer Motion

Archivo: `src/components/Layout.tsx`

Las páginas se renderizan dentro de `AnimatePresence` y `motion.main`:

```tsx
<AnimatePresence mode="wait">
  <motion.main
    key={location.pathname}
    initial={{ opacity: 0, filter: 'blur(10px)' }}
    animate={{ opacity: 1, filter: 'blur(0px)' }}
    exit={{ opacity: 0, filter: 'blur(10px)' }}
    transition={{ duration: 0.35, ease: 'easeInOut' }}
  >
    {currentOutlet}
  </motion.main>
</AnimatePresence>
```

Efecto logrado:

- Al entrar una página: aparece de opacidad 0 a 1.
- El blur baja de 10px a 0px.
- Al salir: vuelve a opacidad 0 y blur 10px.
- `mode="wait"` espera a que termine la salida antes de montar la siguiente pantalla.
- Al finalizar la salida se hace `window.scrollTo(0, 0)` y `ScrollTrigger.refresh()`.

### 12.4 Animación inicial del hero

Archivo: `src/pages/Home.tsx`

El título principal entra desde abajo:

```ts
gsap.fromTo(
  heroRef.current,
  { y: 100, opacity: 0 },
  { y: 0, opacity: 1, duration: 1.5, ease: 'power4.out', delay: 0.2 }
);
```

Efecto:

- El texto inicia 100px más abajo.
- Aparece desde opacidad 0.
- Sube hasta su posición final.
- Usa una curva `power4.out` para una entrada elegante y desacelerada.

### 12.5 Parallax en imágenes de proyectos

Archivo: `src/pages/Home.tsx`

Se seleccionan todos los elementos `.project-image`:

```ts
const projectImages = gsap.utils.toArray('.project-image');
```

Cada imagen recibe un desplazamiento vertical sincronizado con el scroll:

```ts
gsap.to(img, {
  yPercent: 15,
  ease: 'none',
  scrollTrigger: {
    trigger: img.parentElement,
    start: 'top bottom',
    end: 'bottom top',
    scrub: true,
  },
});
```

Efecto:

- La imagen se desplaza verticalmente dentro de su contenedor.
- `scrub: true` hace que la animación dependa directamente del progreso del scroll.
- El resultado es un efecto parallax suave.

### 12.6 Fade-up de proyectos al aparecer en pantalla

Archivo: `src/pages/Home.tsx`

Cada `.project-item` entra con desplazamiento vertical y opacidad:

```ts
gsap.fromTo(item,
  { y: 50, opacity: 0 },
  {
    y: 0,
    opacity: 1,
    duration: 1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: item,
      start: 'top 85%',
    }
  }
);
```

Efecto:

- Las tarjetas inician 50px más abajo.
- Aparecen cuando su parte superior llega al 85% del viewport.
- La animación crea una entrada progresiva mientras el usuario baja por la página.

### 12.7 Entradas de páginas internas

Archivos:

- `src/pages/Proyectos.tsx`
- `src/pages/Nosotros.tsx`
- `src/pages/Contacto.tsx`

Cada página usa una animación similar:

```ts
gsap.fromTo(
  containerRef.current,
  { y: 50, opacity: 0 },
  { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.2 }
);
```

Efecto:

- El contenido entra desde abajo.
- Se desvanece de opacidad 0 a 1.
- Tiene un pequeño retraso para sentirse más suave después del cambio de ruta.

### 12.8 Hover zoom en imágenes

Archivo: `src/index.css`

Al pasar el mouse sobre `.project-item`, la imagen escala:

```css
.project-image {
  transition: transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
}

.project-item:hover .project-image {
  transform: scale(1.05);
}
```

Efecto:

- Zoom suave de 5%.
- Curva cubic-bezier con desaceleración marcada.
- Refuerza la interacción visual sobre cada proyecto.

### 12.9 Marquee horizontal

Archivo: `src/index.css`

El marquee usa animación CSS:

```css
.marquee-content {
  display: inline-block;
  font-size: 4rem;
  font-family: var(--font-serif);
  font-style: italic;
  padding-left: 100%;
  animation: marquee 30s linear infinite;
}

@keyframes marquee {
  0% { transform: translate(0, 0); }
  100% { transform: translate(-100%, 0); }
}
```

Efecto:

- Texto grande en serif italic.
- Movimiento continuo de derecha a izquierda.
- Duración de 30 segundos.
- Repetición infinita.

### 12.10 Transiciones de enlaces

Archivo: `src/index.css`

Los enlaces tienen transición de opacidad:

```css
a {
  transition: opacity 0.3s ease;
}

a:hover {
  opacity: 0.7;
}
```

Efecto:

- Hover simple y consistente.
- Reduce la opacidad al 70%.

## 13. Manejo de limpieza de animaciones

En `Home.tsx`, al desmontar la página se eliminan los ScrollTriggers activos:

```ts
return () => {
  ScrollTrigger.getAll().forEach(t => t.kill());
};
```

Esto evita que queden triggers antiguos al cambiar de página.

En `Layout.tsx`, los listeners del mouse se remueven al desmontar:

```ts
return () => {
  window.removeEventListener('mousemove', handleMouseMove);
  window.removeEventListener('mouseover', handleMouseOver);
};
```

También se destruye la instancia de Lenis:

```ts
return () => {
  lenis.destroy();
};
```

## 14. Assets e imágenes

El proyecto usa imágenes externas desde Unsplash para los proyectos y la página Nosotros. Esto permite construir una estética visual fuerte sin almacenar assets pesados localmente.

Ejemplos de uso:

- Sushi/producto para `Mr. Sushi`.
- Texturas y fondos abstractos para proyectos editoriales.
- Imagen de estudio/oficina para la sección Nosotros.

Assets locales presentes:

- `public/vite.svg`
- `src/assets/react.svg`

Estos assets vienen de la plantilla base y actualmente no forman parte central de la interfaz final.

## 15. Decisiones de diseño

### Estética general

Se eligió un fondo negro con texto blanco para crear contraste, sensación premium y foco sobre las imágenes.

### Tipografía editorial

La mezcla de `Inter` y `Playfair Display` permite combinar:

- Lectura limpia en textos funcionales.
- Titulares expresivos con carácter editorial.

### Grilla asimétrica

La grilla de proyectos evita una composición repetitiva. Cada proyecto tiene diferente tamaño y proporción, lo que da una sensación de portfolio curado.

### Movimiento como lenguaje visual

Las animaciones no son decorativas solamente; ayudan a:

- Guiar la atención.
- Dar continuidad entre páginas.
- Hacer que el scroll se sienta más fluido.
- Dar peso visual a las imágenes.

## 16. Estado actual del proyecto

El proyecto ya cuenta con:

- Configuración funcional de Vite + React + TypeScript.
- Rutas principales implementadas.
- Layout global.
- Navbar y footer.
- Home visual con grilla de proyectos.
- Páginas internas básicas.
- Cursor personalizado.
- Scroll suave.
- Transiciones entre rutas.
- Animaciones con GSAP y ScrollTrigger.
- Estilos globales para la identidad visual.

## 17. Observaciones técnicas

### Textos con caracteres codificados incorrectamente

Algunos textos en los archivos fuente aparecen con caracteres mal codificados, por ejemplo:

- `DiseÃ±amos` en lugar de `Diseñamos`.
- `IlustraciÃ³n` en lugar de `Ilustración`.
- `Â¿Quieres...?` en lugar de `¿Quieres...?`.

Esto parece un problema de codificación de caracteres. La solución recomendada es guardar los archivos `.tsx` y `.css` en UTF-8 y corregir los textos afectados.

### `App.css` no está siendo usado por la aplicación

Existe `src/App.css` con estilos de la plantilla inicial de Vite, pero actualmente no se importa en `App.tsx` ni en `main.tsx`. Por eso sus reglas no afectan la interfaz actual.

Se puede eliminar si no se necesita, o reutilizarlo si se decide separar estilos por componente.

### Enlaces de proyecto

En `Home.tsx`, cada proyecto apunta a:

```tsx
href={`/proyecto/${project.id}`}
```

Sin embargo, no existe una ruta `/proyecto/:id` en `App.tsx`. Actualmente esos enlaces llevarían a una ruta no definida. Si se desea completar el flujo, se recomienda crear una página de detalle de proyecto.

### Formulario de contacto

El formulario de `Contacto.tsx` es visual. No tiene:

- Estado controlado.
- Validación.
- Envío real.
- Integración con correo, backend o API externa.

Para producción sería necesario implementar esa lógica.

### Responsive

El CSS define una base visual fuerte para desktop, pero no incluye media queries específicas para adaptar la grilla de proyectos, el footer o páginas de dos columnas en pantallas pequeñas. Se recomienda agregar ajustes responsive para móvil.

## 18. Posibles mejoras futuras

- Corregir codificación de textos a UTF-8.
- Crear páginas de detalle para cada proyecto.
- Conectar el formulario de contacto.
- Agregar validaciones y mensajes de éxito/error.
- Agregar estados activos en el navbar.
- Implementar menú móvil.
- Optimizar imágenes con assets locales o un CDN propio.
- Agregar `alt` más descriptivos en imágenes.
- Añadir media queries para mejorar mobile.
- Extraer data de proyectos a un archivo independiente.
- Crear componentes reutilizables para tarjetas de proyecto.
- Ajustar limpieza del ticker de GSAP para remover exactamente la misma función registrada.
- Evaluar `prefers-reduced-motion` para usuarios que prefieren menos animación.

## 19. Flujo recomendado de desarrollo

Para trabajar en el proyecto:

```bash
yarn install
yarn dev
```

Para validar antes de entregar:

```bash
yarn lint
yarn build
```

Para revisar el build:

```bash
yarn preview
```

## 20. Conclusión

El desarrollo de `savage` se realizó como una aplicación frontend moderna con React, TypeScript y Vite, centrada en una experiencia visual elegante. El resultado combina navegación por rutas, componentes estructurales, estilos globales, imágenes editoriales, scroll suave, animaciones de entrada, transiciones de página, parallax, marquee y microinteracciones.

La base técnica está lista para evolucionar hacia un portfolio completo: solo falta fortalecer la parte responsive, corregir textos codificados, crear detalles de proyecto y conectar el formulario para dejarlo preparado para producción.
