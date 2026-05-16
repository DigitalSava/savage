# Hito 05 - Páginas institucionales Nosotros y Contacto

## Descripción del objetivo

Reconstruir las páginas institucionales para que el sitio no sea solo un portfolio visual, sino una experiencia completa de estudio: quiénes son, cómo trabajan, dónde están y cómo iniciar una conversación.

Este hito toma las páginas básicas del Vite anterior y las convierte en piezas editoriales sólidas, con contenido claro, imagen bien usada y formulario funcional o preparado para integración.

## Tareas del hito

- Crear ruta `/nosotros` con narrativa institucional, filosofía, capacidades y presencia visual.
- Incluir servicios reales de Savage: Diseño de marca, Naming y Arquitectura, Consultoría de marca, Diseño de Experiencia de Marca, Experiencia audiovisual de marca, Diseño y Desarrollo Web, Diseño outsourcing y Social Media.
- Incorporar señales institucionales del PDF cuando aporten confianza: 10 años, 50 marcas, más de 12 sectores, recomendación de clientes y NPS 70.
- Diseñar una composición de dos columnas o editorial adaptable a mobile.
- Agregar bloques de servicios, clientes, valores o proceso si hay contenido suficiente.
- Crear ruta `/contacto` con llamada clara a escribir.
- Convertir el formulario visual en formulario con estado, validación y feedback.
- Definir destino de envío mediante webhook de n8n hacia un correo específico.
- Agregar estados de error, éxito, carga y validación por campo.
- Mantener datos de ubicación, correos y enlaces consistentes con el footer.

## Requerimientos técnicos

- Usar Server Components para contenido institucional estático.
- Usar Client Component para el formulario si requiere estado, validación o envío.
- Si hay endpoint propio, implementarlo con Route Handler en `route.ts`.
- Si el formulario usa n8n, enviar desde un endpoint server-side propio para no exponer detalles sensibles del webhook en el cliente.
- Validar nombre, email y mensaje antes de enviar.
- No exponer secretos en componentes cliente.
- Mantener labels accesibles, foco visible y mensajes de error asociados.
- Evitar dependencias externas de formularios si la lógica es simple.

## Requerimientos funcionales

- `/nosotros` explica con claridad el tipo de estudio y su enfoque.
- `/contacto` permite al usuario entender cómo iniciar una conversación.
- El formulario no parece decorativo: responde a interacciones y errores.
- El envío del formulario queda preparado para n8n y un correo específico.
- El usuario recibe feedback después de intentar enviar.
- La experiencia funciona sin depender de hover.
- El contenido mantiene tono editorial, breve y seguro.

## Definition of Done del hito 05

- `/nosotros` y `/contacto` están implementadas y enlazadas.
- Ambas páginas tienen un solo `h1` claro.
- El formulario valida campos y muestra estados visibles.
- La estrategia de envío por webhook n8n queda implementada o documentada como pendiente explícito.
- Los datos de contacto son consistentes entre footer y página.
- Las páginas responden correctamente en mobile.
- `yarn lint` pasa sin errores nuevos.
