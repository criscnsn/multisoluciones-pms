# Especificación Fase 1: Design System, Layout Base y Landing Page

## 1. Objetivo y Estrategia Incremental
Construir la identidad visual industrial, el cascarón de navegación y la página de inicio del sitio público de **Multisoluciones Plafones y Muros del Sur**, divididos en **3 bloques revisables**:

- **Bloque 1A (Completado):** CI en GitHub Actions, tokens semánticos extraídos de `logo_mpms.png` y de plataformas oficiales, componentes UI base (`BrandIcons`, `Button`, `Container` a `1440px`, `SectionHeader`, `Breadcrumbs`), utilería sanitizada de WhatsApp + tests Vitest, `BaseLayout.astro`, `Header.astro` adaptativo y `Footer.astro` de 4 columnas.
- **Bloque 1B (Completado):** Hero edge-to-edge con carrusel *fade* de 3 diapositivas, resumen de 6 categorías principales, cobertura peninsular (Yucatán, Campeche, Quintana Roo y Tabasco) y bloque de marcas comercializadas (Panel Rey + grilla tipográfica de marcas del catálogo).
- **Bloque 1C (Completado):** Sección de obras con espacios reservados en *placeholder* y soporte `2025+` en esquemas, ubicación en Mérida con mapa diferido `loading="lazy"` + botón oficial de Google Maps, `/sobre-nosotros` (con filosofía empresarial), `/aviso-de-privacidad` (LFPDPPP) y página `404.astro`.

---

## 2. Decisiones Técnicas y Visuales Registradas

### 2.1. Tokens de Color y Contraste WCAG AA (`web/src/styles/tokens.css`)
Extraídos directamente de `web/public/logo_mpms.png` y de las plataformas externas oficiales:
- **Azul institucional (`--color-brand-primary: #002863`):** Contraste **`14.15:1`** sobre blanco (WCAG AAA). Usado en encabezados, barra superior, bordes activos y botones primarios.
- **Rojo institucional accesible (`--color-brand-accent: #c81010`):** Contraste **`5.9:1`** con texto blanco (WCAG AA).
- **Rojo puro del isotipo (`--color-brand-accent-rule: #fe0101`):** Contraste **`4.02:1`** (`>= 3:1` requerido para elementos gráficos). Reservado **exclusivamente** para filetes y líneas divisoras estructurales (`3px`), nunca para texto normal ni sobre fondo azul.
- **Plataformas externas (`BrandIcons.astro` + `Button.astro`):**
  - **WhatsApp:** `#15803d` / hover `#116932` / active `#0d5227` con texto blanco e ícono SVG oficial desde `web/src/assets/logo-whatsapp-white.svg` (`>= 5.02:1` AA).
  - **Facebook:** `#1666d1` / hover `#1254ad` / active `#0e428a` con texto e ícono SVG oficial blanco (`>= 5.16:1` AA).
  - **Google Maps:** `#ffffff` con borde `#cbd5e1`, hover `#f1f5f9`, active `#e2e8f0`, texto `#0f172a` e ícono SVG multicolor oficial desde `web/src/assets/logo-google-maps.svg`.
- **Regla de aislamiento:** Ningún componente `.astro` o `.tsx` contiene colores hexadecimales sueltos; todos consumen variables CSS de `tokens.css`.

### 2.2. Contenedor Único (`1440px`), Geometría Industrial y Tipografía
- Contenedor único compartido (`w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10`) en Top Bar, Navbar, Breadcrumbs (solo en páginas internas, nunca en portada), secciones de portada y Footer.
- En `Header.astro` (PC), la razón social se presenta en dos líneas balanceadas con peso visual idéntico (`Multisoluciones` / `Plafones y Muros del Sur`) para evitar palabras huérfanas.
- Reglas base de `global.css` encapsuladas en `@layer base` para no interferir con las utilidades `flex` y `grid` de Tailwind CSS v4.
- Prohibición estricta del carácter raya larga (*em-dash*, `U+2014`) en textos visibles, títulos, `aria-label`, breadcrumbs y documentación.
- `border-radius: 0px` (`--radius-none`) en botones, menús, contenedores, indicadores del carrusel y retículas; 3 estados explícitos (`base`, `:hover`, `:active`) y área táctil mínima de `44x44px`.
- **Personalidad Industrial y Plano Técnico:**
  - Retículas milimétricas `24px x 24px` en CSS puro (`.bg-blueprint-light` y `.bg-blueprint-dark` con opacidad `<= 5%`, `0 KB` de imágenes).
  - Tarjetas de categoría en formato **Opción A (celda a sangre)**: listas para recibir `image?: ImageMetadata` con velo oscuro inferior y zoom sutil, respaldadas por superficie oscura `.bg-blueprint-dark`, cotas técnicas reales en `font-mono tabular-nums` (`1.22 x 2.44 m`, `Cal. 26 · 22 · 20`, etc.) y respuesta mecánica seca (`4px` de barra roja inferior y `4px` en flecha).
  - Alternancia de ritmo entre bandas de portada: Hero fotográfico oscuro -> Categorías sobre blanco con retícula oscura -> Cobertura Peninsular oscura (`.bg-blueprint-dark`) -> Marcas sobre blanco -> Trabajos e Instalaciones sobre gris técnico (`.bg-blueprint-light`) -> Ubicación sobre blanco con marco estructural firme alrededor de Google Maps.

### 2.3. Datos Reales de Contacto y Mensajería Centralizada (`company.ts` y `whatsapp.ts`)
- **WhatsApp y teléfono único de cotizaciones:** `+52 999 570 6673` (`529995706673`). Todos los mensajes contextuales (consulta general, producto específico, envío por destino a Yucatán/Campeche/Cancún/Tabasco, proyecto de instalación y recolección en sucursal) viven centralizados exclusivamente en `web/src/features/catalog/utils/whatsapp.ts` (ningún componente `.astro` define textos sueltos de WhatsApp).
- **Horario:** `Lunes a viernes 8:30 a.m. a 5:30 p.m. · Sábados 8:30 a.m. a 1:30 p.m.`
- **Correo electrónico:** Omitido de la web pública por decisión de negocio (`billingEmail` opcional en dominio y Sanity).
- **Enlaces externos verificados:** Enlace exacto al perfil del negocio en Google Maps (`https://maps.app.goo.gl/jPmFYBPhdKV1Sm5S8`) + `embed` oficial con pin resaltado (`0x8f567301d39b88cd:0x3c3ad851a9cddf93`) y Facebook oficial con `target="_blank" rel="noopener noreferrer"`.
- **Limpieza de encabezados:** Eliminados todos los pre-subtítulos decorativos (`eyebrow` / `overline`) y numeraciones de tarjetas para evitar ruido y espacio muerto, conservando únicamente la etiqueta funcional `"Línea Principal en Sistemas Ligeros"` dentro del bloque de Panel Rey.
- **Marcas comercializadas:** `Panel Rey` destacada con logotipo oficial (`web/src/assets/logo-panelrey.png`) y tokens dedicados (`--color-brand-panelrey*` con contraste WCAG AAA) + grilla tipográfica ordenada de marcas presentes en el catálogo (`USG Tablaroca / Durock`, `Armstrong`, `Owens Corning`, `Capsa`, `Pinturas Doal`, `DeWalt`, `Truper`).

---

## 3. Definition of Done (Checklist por Bloque)

### Bloque 1A: Design System, Shell y CI
- [x] **DoD-1A.1 (CI automatizado):** `.github/workflows/ci.yml` creado para ejecutar `typecheck`, `lint`, `test` y `build` en cada `push` y `pull_request` hacia `main`.
- [x] **DoD-1A.2 (Cero hexadecimales sueltos y cero raya larga):** Todos los colores viven únicamente en `web/src/styles/tokens.css` y ningún archivo generado usa `U+2014`.
- [x] **DoD-1A.3 (Sanitización WhatsApp):** `whatsapp.ts` codifica parámetros con `encodeURIComponent()` y pasa pruebas unitarias en Vitest.
- [x] **DoD-1A.4 (Layout horizontal alineado a `1440px` en escritorio y móvil):** Top Bar visible en ambos dispositivos, Navbar de una sola fila con razón social en 2 líneas balanceadas y burger limpio sin borde en móvil, y Footer de 4 columnas en escritorio (`lg:grid-cols-4`).
- [x] **DoD-1A.5 (Quality Gates CLI y verificación 375px / 1440px):** `npm run typecheck`, `npm run lint`, `npm run test` y `npm run build` en `web/` pasan con `0` errores.

### Bloque 1B: Portada (Hero, Categorías, Cobertura y Marcas)
- [x] **DoD-1B.1 (Hero Carousel fade):** Carrusel *fade* edge-to-edge de 3 diapositivas sin breadcrumbs en portada, con un único `<h1>` en la diapositiva 1 (`<h2>` de igual escala en 2 y 3), `loading="eager"` + `fetchpriority="high"` en la primera foto, indicadores clicables (`>= 44x44px`), velo de contraste AA, pausa en interacción y respeto a `prefers-reduced-motion`.
- [x] **DoD-1B.2 (Categorías, Cobertura y Marcas):** Retícula plana de `1px` sin tarjetas anidadas para 6 categorías reales (`/materiales/paneles`, `/materiales/postes`, `/materiales/plafones`, `/materiales/compuestos`, `/materiales/tornilleria`, `/materiales/herramientas`), banda `#cobertura` en 4 columnas para Yucatán, Campeche, Quintana Roo y Tabasco, y bloque de marcas con logotipo oficial de Panel Rey + grilla tipográfica.

### Bloque 1C: Obras, Ubicación, Sobre Nosotros, Legal y 404
- [x] **DoD-1C.1 (Obras y Ubicación):** `WorksPreviewSection.astro` implementada con 3 espacios reservados limpios en *placeholder* y esquemas `projectWork` preparados para `2025+` en dominio y Sanity; `LocationSection.astro` con `id="ubicacion"`, mapa `loading="lazy"` con respaldo seguro y botones oficiales de Google Maps y WhatsApp.
- [x] **DoD-1C.2 (Páginas transversales):** Rutas `/sobre-nosotros` (presentación corporativa con la frase institucional sin repetir bloques de contacto), `/aviso-de-privacidad` (LFPDPPP / derechos ARCO) y `404.astro` implementadas con `Breadcrumbs.astro` en páginas internas.
- [x] **DoD-1C.3 (Verificación integral de cierre Fase 1):** `npm run typecheck`, `npm run lint`, `npm run test` y `npm --prefix web run build` pasan con `0` errores generando `/`, `/sobre-nosotros`, `/aviso-de-privacidad` y `/404.html` sin desbordamiento horizontal ni rayas largas.
