# Registro de Cambios Técnicos (Changelog)

Todos los cambios relevantes de arquitectura, diseño, datos y seguridad de **Multisoluciones Plafones y Muros del Sur** se documentan en este archivo por fase y bloque para facilitar el mantenimiento futuro.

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
