---
name: mpms-design-system
description: Reglas visuales, tokens de diseño, estética industrial de plano arquitectónico, tipografía, espaciados, estados interactivos, botones de marcas externas y lista estricta de anti-patrones prohibidos para Multisoluciones Plafones y Muros del Sur. Activar al crear o modificar CSS, Tailwind, layouts, componentes UI, páginas o estilos.
---

# Design System: Multisoluciones Plafones y Muros del Sur

## Identidad y Referentes
- **Giro:** Venta de materiales para construcción ligera (tablaroca, perfiles galvanizados, compuestos, tornillería, herramientas) e instalación de plafones y muros.
- **Referentes de estructura y flujo:** Panel Rey (`panelrey.com`) y USG México (`[usg.com/es-MX](https://usg.com/es-MX)`). En contenido público mencionar únicamente marcas reales presentes en el inventario (Panel Rey, USG Tablaroca / Durock, Armstrong, Owens Corning, Capsa, Pinturas Doal, DeWalt, Truper).
- **Estética objetivo:** Plano arquitectónico y catálogo técnico industrial. Firme, estructurada, precisa y con carácter de obra real (basada en cuadriláteros, cotas técnicas y retícula con peso estructural; nunca una plantilla genérica intercambiable con otro giro).

## Reglas Obligatorias de Estilo
1. **Tokens semánticos (nunca hexadecimales sueltos en componentes):**
   - Definir toda la paleta únicamente en `web/src/styles/tokens.css`, extrayendo el azul y rojo institucionales del logotipo (`logo_mpms.png` / `logo-mpms-header.png`).
   - Usar identificadores semánticos (`--color-brand-primary`, `--color-brand-accent`, `--color-brand-accent-rule`, `--color-surface`, `--color-surface-muted`, `--color-surface-dark`, `--color-border`, `--color-border-strong`, `--color-border-on-dark`, `--color-text`, `--color-text-muted`, `--color-text-inverse`, `--color-hero-overlay-*`, `--color-brand-panelrey*`).
   - Superficies base en blanco, gris claro técnico y azul marino oscuro estructural; texto base en negro/gris muy oscuro sobre claro y blanco nítido sobre oscuro.
2. **Geometría, contenedor único y espaciado:**
   - `border-radius: 0px` (máximo `2px` solo si un input nativo lo requiere).
   - Contenedor único compartido en toda la web (`w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10`) aplicado por igual en Top Bar, Navbar, Breadcrumbs, Main y Footer para alinear márgenes laterales.
   - Separación mediante retícula limpia, líneas divisoras (`1px solid var(--color-border)`) y `padding`/`gap` equilibrados (nunca pegar texto a los bordes).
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
   - Respetar `@media (prefers-reduced-motion: reduce)` en el carrusel *fade*, `<ClientRouter/>` y transiciones de zoom o desplazamiento en tarjetas.
7. **Navegación adaptativa:**
   - Top Bar informativa visible tanto en escritorio como en versión compacta móvil.
   - Escritorio (`lg:`): barra horizontal superior en una sola fila con logo + razón social equilibrada (`Multisoluciones Plafones y Muros del Sur`), `Inicio`, `Materiales`, `Obras`, `Calculadora`, `Ubicación`, `Contacto` y botón oficial de WhatsApp.
   - Móvil (`< lg`): barra superior en una sola fila con logo compacto (`h-9 w-auto`), botón WhatsApp y menú *burger* limpio sin borde (`border-0 bg-transparent`, `44x44px`, cierre por botón y tecla `Esc`).

## Personalidad Industrial y Plano Técnico
1. **Cotas técnicas reales (`font-mono tabular-nums`):**
   - Cuando una tarjeta, ficha o bloque represente materiales, dimensiones, calibres o cobertura, mostrar datos reales de obra en tipografía monoespaciada (`font-mono text-xs uppercase tracking-wider tabular-nums`), en texto plano con separadores limpios (`·`, `/`) y una línea vertical de acento si aporta jerarquía (nunca encerrados en *pills*).
   - Ejemplos válidos: `1.22 x 2.44 m · 12.7 / 15.9 mm`, `Cal. 26 · 22 · 20`, `0.61 x 0.61 · 0.61 x 1.22 m`.
2. **Peso estructural y hover mecánico:**
   - Diferenciar líneas maestras de líneas auxiliares: rematar encabezados de retículas, bloques de marcas o marcos clave con `border-t-2` en `--color-brand-primary` o `--color-brand-accent-rule`, y `border-l-[3px]` en elementos de acento, combinados con divisiones internas de `1px`.
   - Usar interacciones secas y firmes en tarjetas clicables: aparición de barra inferior sólida roja (`4px`), desplazamiento horizontal sutil de flechas (`4px`) y zoom contenido (`scale-105` dentro de `overflow-hidden`, desactivado con `prefers-reduced-motion`). Sin sombras difusas ni elevaciones tipo SaaS.
3. **Textura arquitectónica en CSS puro (0 KB de imágenes):**
   - Usar utilerías de retícula milimétrica (`24px x 24px`, opacidad `<= 5%`) definidas en `web/src/styles/global.css`:
     - `.bg-blueprint-light`: líneas sutiles en azul institucional sobre superficies claras o gris técnico.
     - `.bg-blueprint-dark`: líneas sutiles en blanco sobre superficies oscuras (`--color-surface-dark`).
   - Aplicar de forma selectiva en bandas técnicas, encabezados destacados o estados sin foto (no saturar cada bloque de texto extenso).
4. **Contraste de ritmo entre bandas:**
   - Alternar la temperatura visual de secciones consecutivas (oscuro `--color-surface-dark`, blanco `--color-surface` y gris técnico `--color-surface-muted` con `.bg-blueprint-light`) para evitar páginas planas y destacar llamadas a la acción clave (como los botones de WhatsApp sobre banda oscura).
5. **Tarjetas de categoría y bloques fotográficos (Opción A: foto a sangre):**
   - Las tarjetas de categoría en portada o destacados usan fotografía cubriendo el `100%` de la celda (`object-cover`), velo degradado oscuro de abajo hacia arriba (`--color-hero-overlay-solid` hacia `--color-hero-overlay-fade`) para contraste `>= 4.5:1`, cota técnica en `font-mono` arriba a la izquierda, título/descripción/enlace en blanco abajo y barra inferior roja de `4px` en hover/focus.
   - **Estado temporal sin foto:** Si una categoría aún no tiene fotografía asignada, renderizar fondo oscuro (`--color-surface-dark`) con `.bg-blueprint-dark` y degradado sutil hacia `--color-brand-primary`, de modo que la celda conserve peso visual hoy y reciba `<Image/>` después sin cambiar colores ni estructura.

## Anti-patrones Estrictamente Prohibidos
- **NO** usar el carácter raya larga (*em-dash*, `U+2014`) en ningún texto visible de la interfaz, títulos, `aria-label`, breadcrumbs ni documentación generada. Usar dos puntos (`:`), guion simple (`-`) o punto medio (`·`) según corresponda.
- **NO** usar pre-subtítulos de relleno (`eyebrow`/`overline`) en `SectionHeader` ni etiquetas superiores que repitan lo que ya dice el título. Únicamente se permiten subtítulos cortos cuando aporten contexto real de negocio (como `"Línea Principal en Sistemas Ligeros"` en Panel Rey).
- **NO** usar numeraciones decorativas (`01`, `02`, `03`) que no aporten valor técnico real.
- **NO** usar bordes redondeados excesivos (`rounded-lg`, `rounded-xl`, `rounded-full` en tarjetas o botones principales).
- **NO** usar color morado ni degradados/efectos neón.
- **NO** aplicar efectos de brillo o resplandor (*glow* / `box-shadow` luminoso) en texto, botones o imágenes.
- **NO** crear el efecto *"mamushka"* (tarjetas anidadas dentro de otras tarjetas que consumen espacio con bordes redundantes).
- **NO** agregar *pills* o etiquetas decorativas falsas sin respaldo real (ej. `"En vivo"`, `"Activo"`, `"Disponible ahora"`).
- **NO** usar cajones deslizables (*drawers*) ni modales/popups para el detalle de productos; cada producto tiene su página dedicada.