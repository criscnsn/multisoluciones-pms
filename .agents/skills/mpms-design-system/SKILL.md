---
name: mpms-design-system
description: Reglas visuales, tokens de diseño, tipografía, espaciados, estados interactivos, botones de marcas externas y lista estricta de anti-patrones prohibidos para Multisoluciones Plafones y Muros del Sur. Activar al crear o modificar CSS, Tailwind, layouts, componentes UI, páginas o estilos.
---

# Design System: Multisoluciones Plafones y Muros del Sur

## Identidad y Referentes
- **Giro:** Venta de materiales para construcción ligera (tablaroca, perfiles galvanizados, compuestos, tornillería, herramientas) e instalación de plafones y muros.
- **Referentes de estructura y flujo:** Panel Rey (`panelrey.com`) y USG México (`[usg.com/es-MX](https://usg.com/es-MX)`). Nota: USG es únicamente inspiración visual; en contenido público solo mencionar marcas realmente comercializadas (como Panel Rey).
- **Estética objetivo:** Industrial, firme, estructurada y profesional, basada en cuadriláteros y retícula clara.

## Reglas Obligatorias de Estilo
1. **Tokens semánticos (nunca hexadecimales sueltos en componentes):**
   - Definir la paleta en `web/src/styles/tokens.css` extrayendo el azul y el rojo institucionales de `public/logo_mpms.png`.
   - Usar identificadores semánticos (`--color-brand-primary`, `--color-brand-accent`, `--color-surface`, `--color-surface-muted`, `--color-border`, `--color-text`, `--color-text-muted`).
   - Superficies en blanco y gris claro; texto base en negro/gris muy oscuro.
2. **Geometría, contenedor único y espaciado:**
   - `border-radius: 0px` (máximo `2px` si un input nativo lo requiere).
   - Contenedor único compartido en toda la web (`w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10`) aplicado por igual en Top Bar, Navbar, Breadcrumbs, Main y Footer para alinear márgenes laterales.
   - Separación mediante retícula limpia, líneas divisoras sutiles (`1px solid var(--color-border)`) y `padding`/`gap` equilibrados (nunca pegar texto a los bordes).
   - En `global.css`, toda regla base debe declararse dentro de `@layer base` para nunca anular utilidades `flex` o `grid` de Tailwind CSS.
3. **Botones con 3 estados explícitos y jerarquía clara:**
   - Todo botón debe definir: estado **base**, estado **hover** (solo cambio limpio de color) y estado **active/pressed** (solo cambio limpio de color), manteniendo `border-radius: 0px` y contraste WCAG AA `>= 4.5:1`.
   - Distinguir visualmente botones **primarios** de **secundarios** (ej. Ver detalle, Descargar ficha técnica).
4. **Botones e íconos oficiales de plataformas externas (`BrandIcons.astro`):**
   - Usar exclusivamente los archivos SVG oficiales en `web/src/assets/` (`logo-whatsapp-white.svg`, `logo-google-maps.svg`) e ícono oficial de Facebook desde `web/src/components/ui/BrandIcons.astro` (prohibido usar íconos genéricos de Lucide o PNGs para marcas externas).
   - Aplicar los tokens semánticos de plataforma definidos en `tokens.css` con `border-radius: 0px`, 3 estados (`base`, `hover`, `active`) y contraste WCAG AA `>= 4.5:1`:
     - **WhatsApp:** fondo verde accesible (`#15803D`, hover `#116932`, active `#0D5227`) con texto e ícono blanco.
     - **Facebook:** fondo azul accesible (`#1666D1`, hover `#1254AD`, active `#0E428A`) con texto e ícono blanco.
     - **Google Maps:** fondo blanco (`#FFFFFF`, borde `#CBD5E1`, hover `#F1F5F9`, active `#E2E8F0`) con texto oscuro e ícono SVG multicolor oficial de Maps.
5. **Responsive fluido y ergonomía móvil:**
   - Usar `rem`, `clamp()`, CSS Grid/Flexbox con `minmax()` y contenedores con `max-width` (evitar anchos fijos en `px` que causen desbordamiento horizontal).
   - Todo elemento clicable en móvil debe tener un área táctil mínima de `44x44px`.
6. **Accesibilidad visual y movimiento:**
   - Contraste mínimo WCAG AA de `4.5:1` en texto normal y `3:1` en texto grande/bordes de control. Nunca poner texto rojo sobre fondo azul.
   - Respetar `@media (prefers-reduced-motion: reduce)` en el carrusel *fade* y en `<ClientRouter/>`.
7. **Navegación adaptativa:**
   - Top Bar informativa visible tanto en escritorio como en versión compacta móvil.
   - Escritorio (`lg:`): barra horizontal superior en una sola fila con logo + razón social equilibrada (`Multisoluciones Plafones y Muros del Sur`), `Inicio`, `Materiales`, `Obras`, `Calculadora`, `Ubicación`, `Contacto` y botón oficial de WhatsApp.
   - Móvil (`< lg`): barra superior en una sola fila con logo compacto (`h-9 w-auto`), botón WhatsApp y menú *burger* limpio sin borde (`border-0 bg-transparent`, `44x44px`, cierre por botón y tecla `Esc`).

## Anti-patrones Estrictamente Prohibidos
- **NO** usar el carácter raya larga (*em-dash*, `U+2014`) en ningún texto visible de la interfaz, títulos, `aria-label`, breadcrumbs ni documentación generada. Usar dos puntos (`:`), guion simple (`-`) o punto medio (`·`) según corresponda.
- **NO** usar bordes redondeados excesivos (`rounded-lg`, `rounded-xl`, `rounded-full` en tarjetas o botones principales).
- **NO** usar color morado ni degradados/efectos neón.
- **NO** aplicar efectos de brillo o resplandor (*glow* / `box-shadow` luminoso) en texto, botones o imágenes.
- **NO** crear el efecto *"mamushka"* (tarjetas anidadas dentro de otras tarjetas que consumen espacio con bordes redundantes).
- **NO** agregar *pills* o etiquetas decorativas falsas sin respaldo real (ej. `"En vivo"`, `"Activo"`, `"Disponible ahora"`).
- **NO** usar cajones deslizables (*drawers*) ni modales/popups para el detalle de productos; cada producto tiene su página dedicada.
