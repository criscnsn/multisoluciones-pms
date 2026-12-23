---
name: mpms-design-system
description: Reglas visuales, tokens de diseño, tipografía, espaciados, estados interactivos y lista estricta de anti-patrones prohibidos para Multisoluciones Plafones y Muros del Sur. Activar al crear o modificar CSS, Tailwind, layouts, componentes UI, páginas o estilos.
---

# Design System — Multisoluciones Plafones y Muros del Sur

## Identidad y Referentes
- **Giro:** Venta de materiales para construcción ligera (tablaroca, perfiles galvanizados, compuestos, tornillería, herramientas) e instalación de plafones y muros.
- **Referentes de estructura y flujo:** Panel Rey (`panelrey.com`) y USG México (`[usg.com/es-MX](https://usg.com/es-MX)`). Nota: USG es únicamente inspiración visual; en contenido público solo mencionar marcas realmente comercializadas (como Panel Rey).
- **Estética objetivo:** Industrial, firme, estructurada y profesional, basada en cuadriláteros y retícula clara.

## Reglas Obligatorias de Estilo
1. **Tokens semánticos (nunca hexadecimales sueltos en componentes):**
   - Definir la paleta en `web/src/styles/tokens.css` extrayendo el azul y el rojo institucionales de `public/logo_mpms.png`.
   - Usar identificadores semánticos (`--color-brand-primary`, `--color-brand-accent`, `--color-surface`, `--color-surface-muted`, `--color-border`, `--color-text`, `--color-text-muted`).
   - Superficies en blanco y gris claro; texto base en negro/gris muy oscuro.
2. **Geometría y espaciado:**
   - `border-radius: 0px` (máximo `2px` si un input nativo lo requiere).
   - Separación mediante retícula limpia, líneas divisoras sutiles (`1px solid var(--color-border)`) y `padding`/`gap` equilibrados (nunca pegar texto a los bordes).
3. **Botones con 3 estados explícitos y jerarquía clara:**
   - Todo botón debe definir: estado **base**, estado **hover** (solo cambio limpio de color) y estado **active/pressed** (solo cambio limpio de color).
   - Distinguir visualmente botones **primarios** (ej. Cotizar por WhatsApp) de **secundarios** (ej. Ver detalle, Descargar ficha técnica).
4. **Responsive fluido y ergonomía móvil:**
   - Usar `rem`, `clamp()`, CSS Grid/Flexbox con `minmax()` y contenedores con `max-width` (evitar anchos fijos en `px` que causen desbordamiento horizontal).
   - Todo elemento clicable en móvil debe tener un área táctil mínima de `44x44px`.
5. **Accesibilidad visual y movimiento:**
   - Contraste mínimo WCAG AA de `4.5:1` en texto normal y `3:1` en texto grande/bordes de control. Nunca poner texto rojo sobre fondo azul.
   - Respetar `@media (prefers-reduced-motion: reduce)` en el carrusel *fade* y en `<ClientRouter/>`.
6. **Navegación adaptativa:**
   - Escritorio: barra horizontal superior con `Inicio`, `Materiales`, `Obras`, `Calculadora`, `Ubicación`, `Contacto` y botón destacado de WhatsApp.
   - Móvil: barra superior limpia con logo, acceso a WhatsApp y menú *burger* desplegable (con cierre por botón y tecla `Esc`).

## Anti-patrones Estrictamente Prohibidos
- **NO** usar bordes redondeados excesivos (`rounded-lg`, `rounded-xl`, `rounded-full` en tarjetas o botones principales).
- **NO** usar color morado ni degradados/efectos neón.
- **NO** aplicar efectos de brillo o resplandor (*glow* / `box-shadow` luminoso) en texto, botones o imágenes.
- **NO** crear el efecto *"mamushka"* (tarjetas anidadas dentro de otras tarjetas que consumen espacio con bordes redundantes).
- **NO** agregar *pills* o etiquetas decorativas falsas sin respaldo real (ej. `"En vivo"`, `"Activo"`, `"Disponible ahora"`).
- **NO** usar cajones deslizables (*drawers*) ni modales/popups para el detalle de productos; cada producto tiene su página dedicada.