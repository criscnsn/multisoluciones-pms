# Registro de Cambios Técnicos (Changelog)

Todos los cambios relevantes de arquitectura, diseño, datos y seguridad de **Multisoluciones Plafones y Muros del Sur** se documentan en este archivo por fase y bloque para facilitar el mantenimiento futuro.

---

## [Fase 1 - Identidad Visual Industrial y Plano Técnico] - 2026-12-23
### Agregado
- **Reglas permanentes de Personalidad Industrial (`.agents/skills/mpms-design-system/SKILL.md`):** Documentadas las 6 directrices para todo el proyecto (cero rellenos decorativos `eyebrow` o numeraciones `01..06`, cotas técnicas en `font-mono tabular-nums`, jerarquía de líneas maestras `2px-3px`, retículas arquitectónicas CSS `24px x 24px` con opacidad `<= 5%`, alternancia de ritmo entre bandas claras/grises/oscuras y tarjetas de categoría Opción A con foto a sangre).
- **Retículas arquitectónicas y velos dedicados en CSS puro (`web/src/styles/tokens.css`, `web/src/styles/global.css`):** Tokens `--color-blueprint-line-light`, `--color-blueprint-line-dark`, `--blueprint-grid-size` (`24px`), `--color-category-fallback-wash` y tokens específicos de velo ligero con ventana central abierta para categorías (`--color-cat-overlay-bottom`, `--color-cat-overlay-mid`, `--color-cat-overlay-clear`, `--color-cat-overlay-top`), junto con las utilerías `.bg-blueprint-light`, `.bg-blueprint-dark` (`0 KB` de imágenes) y contorno `:focus-visible` blanco de alto contraste sobre superficies oscuras.
- **Imágenes reales de categorías (`web/src/assets/categories/`):** Integrados los 6 banners fotográficos optimizados con `<Image />` de Astro para Paneles, Postes y Perfiles, Plafones, Compuestos, Tornillería y Herramientas.

### Modificado
- **Tarjetas de Categoría Opción A (`web/src/features/home/CategorySummarySection.astro`):** Rediseño a celdas a sangre (`min-h-[240px] sm:min-h-[260px]`) bajo el título *"Productos Principales"* con línea maestra superior `border-t-2 border-[var(--color-brand-primary)]`, fotografías reales en `<Image />`, velo ligero `.mpms-cat-card__veil` con ventana abierta al centro y contraste en extremos (transición de opacidad en *hover/focus*), zoom `scale-105` (respetando `prefers-reduced-motion`), respaldo `.bg-blueprint-dark`, cotas reales de obra en `font-mono` en la esquina superior izquierda, marca de escuadra y barra roja mecánica inferior de `4px`.
- **Contraste de ritmo y peso estructural en Landing Page y páginas internas:**
  - `SectionHeader.astro`: soporte `inverse?: boolean` para encabezados blancos nítidos sobre bandas oscuras sin pre-subtítulos `eyebrow`.
  - `CoverageSection.astro`: banda oscura (`--color-surface-dark` + `.bg-blueprint-dark`) con línea superior roja de `2px`, divisores `--color-border-on-dark`, textos ajustados de cobertura hacia 4 estados del sureste (incluyendo Villahermosa), índices contextuales en `font-mono` (`MÉRIDA Y MUNICIPIOS`, `ENVÍO PROGRAMADO`, `RIVIERA Y CANCÚN`, `COBERTURA SURESTE`) y barra inferior de alto contraste con los 4 botones verdes de WhatsApp.
  - `BrandsSection.astro`: línea superior maestra `border-t-2 border-[var(--color-brand-primary)]` en la retícula de marcas manteniendo intacto el bloque destacado azul de Panel Rey.
  - `WorksPreviewSection.astro` y `sobre-nosotros.astro`: superficie gris técnica (`--color-surface-muted` + `.bg-blueprint-light`), línea superior maestra de `2px`, cotas técnicas en `font-mono` sin numeración decorativa y filete izquierdo rojo de `3px` en los encuadres de obra/enfoque.
  - `LocationSection.astro`: marco estructural firme (`border border-[var(--color-border-strong)]` + `border-t-2 border-[var(--color-brand-primary)]`) integrando el panel de mostrador y el `iframe` de Google Maps.
- **Ajustes de textos y anclas (`Footer.astro`, `HeroCarousel.astro`):** Reubicado el ancla `id="contacto"` directamente a la columna de contacto en el Footer, simplificadas las etiquetas (*Menú*, *Ubicación*, *Sucursal*) y actualizada la mención de cobertura a Villahermosa en el carrusel principal.

---

## [Fase 1 - Bloque 1C] - 2026-12-23
### Agregado
- **Sección de Obras en Portada (`web/src/features/home/WorksPreviewSection.astro`):** 3 espacios reservados limpios con marcadores visuales (*placeholders*) indicando dónde irán obras ejecutadas o servicios de instalación (plafones, muros divisorios y diseño de interiores) sin fotos falsas de stock.
- **Sección de Ubicación en Mérida (`web/src/features/home/LocationSection.astro`):** Bloque definitivo `id="ubicacion"` con enlace oficial exacto (`https://maps.app.goo.gl/jPmFYBPhdKV1Sm5S8`), `iframe` con el pin oficial resaltado del negocio en Google Maps (`loading="lazy"`), horarios diferenciados, teléfono/WhatsApp y respaldo directo para redes móviles de obra (`RNF-08`).
- **Cotización rápida de envío por destino (`CoverageSection.astro`, `whatsapp.ts`):** Barra `"Quiero cotizar un envío a:"` con 4 botones directos de WhatsApp (`Yucatán`, `Campeche`, `Cancún`, `Tabasco`) que envían mensajes personalizados por estado/ciudad.
- **Página Sobre Nosotros (`web/src/pages/sobre-nosotros.astro`):** Presentación empresarial con `Breadcrumbs`, bloque destacado de la filosofía institucional (*"La paciencia es una virtud, la eficiencia una responsabilidad"*) y pilares de suministro/instalación, sin duplicar bloques de contacto.
- **Aviso de Privacidad Integral (`web/src/pages/aviso-de-privacidad.astro`):** Cumplimiento completo del Art. 15 de la LFPDPPP vigente (declaración expresa de no recabar datos sensibles, finalidades primarias, ausencia de cookies publicitarias, transparencia sobre servicios externos, procedimiento gratuito ARCO con plazos de 20 y 15 días hábiles, REPEP PROFECO y Secretaría Anticorrupción y Buen Gobierno), maquetado en 2 columnas (`4 + 8`) en PC con índice lateral navegable.

### Modificado
- **Centralización total de mensajes de WhatsApp (`web/src/features/catalog/utils/whatsapp.ts`):** Todos los textos y generadores contextuales (`buildGeneralQuoteWhatsAppUrl`, `buildProductQuoteWhatsAppUrl`, `buildShippingQuoteWhatsAppUrl`, `buildInstallationQuoteWhatsAppUrl`, `buildBranchPickupWhatsAppUrl`) viven en un único módulo probado en Vitest (`6` pruebas), eliminando cadenas sueltas en componentes `.astro`.
- **Limpieza visual de encabezados y tarjetas:** Eliminados los pre-subtítulos decorativos (`eyebrow` / `overline`) en `SectionHeader.astro`, `HeroCarousel.astro` y páginas internas (conservando únicamente `"Línea Principal en Sistemas Ligeros"` en el bloque de Panel Rey), así como la numeración `01..06` y el botón inferior redundante en `CategorySummarySection.astro`.
- **Soporte de año `2025+` para Obras (`web/src/domain/projectWork.ts`, `studio/schemas/projectWork.ts`, `studio/deskStructure.ts`):** Ampliado el rango mínimo de año de `2026` a `2025` para permitir registrar proyectos de 2025 en adelante.
- **Ancla de Ubicación (`Footer.astro`, `index.astro`):** Integrados `WorksPreviewSection` y `LocationSection` en la portada y retirado el `id="ubicacion"` temporal del Footer para mantener IDs únicos en el DOM.

---

## [Fase 1 - Bloque 1B] - 2026-12-23
### Agregado
- **Página `404.astro` base (`web/src/pages/404.astro`):** Vista personalizada (`noindex`) con botones directos para volver al Inicio o cotizar por WhatsApp.
- **Hero Carousel *fade* (`web/src/features/home/HeroCarousel.astro`):** Carrusel edge-to-edge de 3 diapositivas con transición *fade* en Astro nativo (`0 KB` de React), fotografías temporales optimizadas en `web/src/assets/hero/` (`fetchpriority="high"` en la primera imagen), velo oscuro direccional para contraste WCAG AA, un único `<h1>` en la diapositiva 1 (`<h2>` de igual escala en 2 y 3), indicadores rectangulares clicables (`>= 44x44px`), pausa en *hover/focus* y desactivación automática de rotación con `prefers-reduced-motion`.
- **Resumen de Categorías Principales (`web/src/features/home/CategorySummarySection.astro`):** Retícula plana de `1px` (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`, sin tarjetas anidadas) conectada a las rutas reales `/materiales/paneles`, `/materiales/postes`, `/materiales/plafones`, `/materiales/compuestos`, `/materiales/tornilleria` y `/materiales/herramientas`.
- **Cobertura Peninsular (`web/src/features/home/CoverageSection.astro`):** Banda `#cobertura` sobre `--color-surface-muted` con 4 columnas rectas (`grid-cols-2 lg:grid-cols-4`) para Yucatán, Campeche, Quintana Roo y Tabasco + CTA directo a WhatsApp para cotizar envío.
- **Marcas Comercializadas (`web/src/features/home/BrandsSection.astro`):** Bloque destacado de Panel Rey con tokens propios (`--color-brand-panelrey*` con contraste WCAG AA/AAA verificado) y logotipo `logo-panelrey.png` en blanco + grilla tipográfica recta de marcas reales del inventario (`USG Tablaroca / Durock`, `Armstrong`, `Owens Corning`, `Capsa`, `Pinturas Doal`, `DeWalt`, `Truper`).

### Modificado
- **Navegación, espaciados y ajustes visuales:**
  - Agregado enlace `Sobre Nosotros` (`/sobre-nosotros`) en `Header.astro` (PC y móvil) y `Footer.astro`.
  - Eliminada la línea divisora horizontal y el espacio muerto inferior de `SectionHeader.astro`, compactando el margen superior de las grillas (`mt-5`).
  - Ancla temporal `id="ubicacion"` con `scroll-mt-28` en la dirección de sucursal Mérida del Footer hasta construir la sección de mapa en el Bloque 1C.
  - Horario actualizado en `company.ts`, Header y Footer (`Lunes a viernes 8:30 a.m. a 5:30 p.m. · Sábados 8:30 a.m. a 1:30 p.m.`).
  - `Container.astro` ampliado a `w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10` para mejor aprovechamiento horizontal en escritorio.
  - `Header.astro` ajustado en PC para renderizar la razón social en dos líneas balanceadas (`Multisoluciones` / `Plafones y Muros del Sur`) sin palabras huérfanas.
  - `BrandIcons.astro` conectado directamente a los activos SVG oficiales `logo-whatsapp-white.svg` y `logo-google-maps.svg` en `web/src/assets/`.
  - `index.astro` configurado sin `Breadcrumbs.astro` en la portada para que el Hero arranque inmediatamente debajo del Header.
  - Eliminada toda integración, configuración, token y referencia a Waze en código, esquemas de Sanity, skills y documentación (manteniendo únicamente Google Maps para navegación).

---

## [Fase 1 - Bloque 1A] - 2026-12-23
### Agregado
- **Integración Continua (`.github/workflows/ci.yml`):** Pipeline automático en GitHub Actions que valida `typecheck`, `lint`, `test` y `build` en cada `push` o `pull_request` a `main`.
- **Design System Industrial (`web/src/styles/tokens.css`, `global.css`):** Paleta semántica extraída de `logo_mpms.png` con contraste WCAG AA verificado (`#002863` azul primario, `#c81010` rojo acento, `#fe0101` filete estructural), tokens oficiales accesibles para WhatsApp, Facebook y Google Maps, `border-radius: 0px`, reglas base encapsuladas en `@layer base` y soporte `@media (prefers-reduced-motion: reduce)`.
- **Activos optimizados (`web/src/assets/`):** Recorte ajustado del isotipo horizontal (`logo-mpms-header.png`), logotipo oficial de marca comercializada (`logo-panel-rey.png`) y SVGs oficiales de plataformas.
- **Componentes UI base (`web/src/components/ui/`):** `BrandIcons.astro`, `Button.astro` (3 estados explícitos `base`/`hover`/`active` y área táctil `>= 44x44px`), `Container.astro`, `SectionHeader.astro` y `Breadcrumbs.astro`.
- **Utilería sanitizada de WhatsApp (`web/src/features/catalog/utils/whatsapp.ts`):** Generadores de enlaces `wa.me` con `encodeURIComponent()` y 5 pruebas unitarias en Vitest (`whatsapp.test.ts`).
- **Shell del sitio público (`BaseLayout.astro`, `Header.astro`, `Footer.astro`):**
  - Top Bar informativa visible tanto en escritorio como en versión compacta móvil.
  - Navbar horizontal en una sola fila en PC y fila limpia en móvil (logo `h-9` + botón Cotizar + menú *burger* sin borde con cierre por `Esc`).
  - Footer estructurado en 4 columnas en escritorio (`lg:grid-cols-4`), 2 en tablet (`md:grid-cols-2`) y 1 en móvil, con franja inferior horizontal de avisos legales (`RNF-16`), copyright y privacidad.
- **Especificación de Fase 1:** Creado `docs/specs/01-design-system-y-landing.md`.

### Modificado
- **Skill de diseño (`.agents/skills/mpms-design-system/SKILL.md`):** Registrada la prohibición global de la raya larga (`U+2014`) y la convención obligatoria de botones e íconos oficiales para plataformas externas.
- **Datos de empresa (`web/src/config/company.ts`, `siteSettings`):** Actualizado número único `+52 999 570 6673`, horario `Lunes a viernes 8:30 a.m. a 5:30 p.m. · Sábados 8:30 a.m. a 1:30 p.m.`, enlaces reales de Google Maps y Facebook, y `billingEmail` configurado como opcional.

---

## [Fase 0 - Preparación, Sanity Studio y Migrador CSV] - 2026-12-23
### Agregado
- **Higiene y estructura base (`f2b4781`):** `.gitignore` blindado para excluir `idea/`, `Productos_MPYMDS.csv`, `*.ndjson` y `.env*`; separación modular en `web/`, `studio/`, `scripts/` y `docs/specs/00-fase-preparacion.md`.
- **Proyecto Astro (`web/`):** Configuración SSG con TypeScript estricto, Tailwind CSS v4, ESLint 9 + Prettier, Vitest y contratos Zod de dominio sin precios ni clave SAT (`RF-10`).
- **Sanity Studio en español (`studio/`):** Esquemas `product` (con `aliases`, `variants`, `previousPaths`, `previousCodes`, validación asíncrona GROQ para cambio seguro a códigos inexistentes y `options.slugify`), `category`, `projectWork` y `siteSettings` (*singleton*), más triple protección `noindex`.
- **Navegación por categoría en Studio (`0dab827`):** Filtro dinámico *Por categoría* dentro de Productos con preselección automática de categoría al crear nuevos artículos y ordenamientos en español.
- **Compatibilidad Vite en navegador (`994c3d5`):** Carga de variables `SANITY_STUDIO_*` mediante `import.meta.env` sin importar `node:process` en cliente.
- **Migrador CSV (`scripts/migrate-csv.ts`):** Parser validado con Zod para `,CODIGO,DESCRIPCION,PESO`, soporte de hasta 5 decimales en peso (kg) para tornillería, normalización estricta de slugs (`ñ` -> `n`, pulgadas y símbolos) e importación de 18 categorías y 224 productos al dataset `production` de Sanity.
