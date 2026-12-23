# Arquitectura Técnica y Plan de Acción

## 1. Stack Tecnológico Definitivo
- **Framework Web:** **Astro** (generación estática SSG por defecto + `<ClientRouter />` para View Transitions respetando `prefers-reduced-motion`) + **TypeScript** (`strict: true`).
- **Interactividad:** **Islas de React** únicamente donde se requiere estado dinámico (buscador/filtros del catálogo sincronizados con `?q=` y calculadora).
- **Estilos:** **Tailwind CSS** (o CSS Modules) configurado sobre *design tokens* estrictos en `src/styles/tokens.css`.
- **Búsqueda en cliente:** **Fuse.js** o **MiniSearch** con normalización previa de acentos y minúsculas.
- **Validación de esquemas:** **Zod** (para validar datos del CSV y contratos de datos del CMS).
- **CMS y Almacenamiento de Assets:** **Sanity CMS (Plan Gratuito)** — gestiona productos, categorías, obras, imágenes optimizadas (CDN WebP/AVIF) y PDFs de fichas técnicas (100 GB incluidos).
- **Panel de Administración:** **Sanity Studio** personalizado en español, alojado en el subdominio `admin.multisolucionesplafonesymurosdelsur.com` (carpeta `/studio` independiente).
- **Hosting, Dominio y Analítica:** **Cloudflare Pages** (uso comercial gratuito conectado a GitHub) + **Cloudflare Registrar** (`multisolucionesplafonesymurosdelsur.com`) + **Cloudflare Web Analytics**.
- **Calidad y Pruebas:** **Biome** (o ESLint + Prettier), **Vitest** (pruebas unitarias) y **Playwright** (pruebas visuales/E2E en `375px` y `1440px`).

---

## 2. Arquitectura Modular (Preparada para Refactorizar)
Para garantizar que el proyecto nunca se convierta en código espagueti y permita activar precios o e-commerce en el futuro sin romper nada, se aplica el **Patrón Repositorio** en tres capas:

~~~text
[Componentes UI / Astro + React]  --->  [Dominio y Contratos TS]  --->  [Adaptador de Datos]
        (Solo presentación)               (Product, Work, Config)        (Hoy: sanity.adapter.ts)
                                                                         (Futuro: supabase/shopify)
~~~

### Estructura de Carpetas del Repositorio
~~~text
/
├── .agents/skills/            # Skills personalizadas para Antigravity CLI
├── docs/                      # Documentación base y specs por hito
│   ├── borrador_conceptual_final.md
│   ├── requerimientos_funcionales_y_no_funcionales.md
│   ├── arquitectura_stack_y_plan_de_acci_n.md
│   └── specs/                 # Un archivo pequeño de criterios por cada fase
├── scripts/
│   ├── migrate-csv.ts         # Convierte Productos_MPYMDS.csv -> productos.ndjson
│   ├── generate-redirects.ts  # Genera dist/_redirects (301) desde previousPaths en build
│   └── fixtures/              # productos_mock.csv (5 filas falsas para tests)
├── studio/                    # Proyecto independiente de Sanity Studio (subdominio admin.*)
│   ├── schemas/               # product.ts (incluye previousPaths), category.ts, projectWork.ts, siteSettings.ts
│   └── sanity.config.ts
└── web/                       # Sitio público en Astro
    ├── public/
    │   ├── _headers           # Cabeceras HTTP de seguridad para Cloudflare Pages
    │   └── robots.txt
    └── src/
        ├── config/
        │   ├── company.ts     # Dirección, WhatsApp principal, horarios, cobertura
        │   └── features.ts    # Feature flags (ej. showPrices: false, enableCart: false)
        ├── domain/            # Tipos TypeScript y esquemas Zod (agnósticos al CMS; Product con previousPaths)
        ├── data/
        │   ├── repository.ts  # Interfaz única consumida por la app
        │   └── sanity.adapter.ts
        ├── components/ui/     # Botones, contenedores, breadcrumbs, estados vacíos (sin lógica de negocio)
        ├── features/
        │   ├── catalog/       # CatalogSearch.tsx, filtros, tarjetas, tabla de variantes, utils (search.ts, whatsapp.ts)
        │   ├── works/         # Galería de obras 2026+ y filtro por año
        │   └── calculator/    # Asistente guiado (Fase final)
        ├── layouts/           # BaseLayout.astro (ClientRouter, SEO, JSON-LD, Header, Footer)
        ├── pages/
        │   ├── index.astro
        │   ├── materiales/
        │   │   ├── index.astro              # Catálogo general + buscador global + categorías
        │   │   └── [category]/
        │   │       ├── index.astro          # Página dedicada por categoría
        │   │       └── [slug].astro         # Página dedicada de detalle de producto
        │   ├── obras/
        │   ├── calculadora.astro
        │   ├── aviso-de-privacidad.astro
        │   └── 404.astro
        └── styles/
            └── tokens.css     # Tokens de color, tipografía y espaciado
~~~

---

## 3. Flujo de Migración de `Productos_MPYMDS.csv`
1. Mantener `Productos_MPYMDS.csv` y cualquier archivo `.ndjson` **excluidos en `.gitignore`**.
2. Ejecutar `scripts/migrate-csv.ts` en local:
   - Detecta filas divisoras de categoría (`Paneles`, `Compuestos`, etc.) y las asigna a los productos subsecuentes.
   - Valida cada fila con Zod (código, descripción, peso opcional, detección de variantes).
   - Genera `slug` limpio y único para cada categoría (`categorySlug`) y cada producto (`slug`).
   - Exporta `productos.ndjson`.
3. Importar a Sanity una sola vez con `npx sanity dataset import productos.ndjson production`.
4. A partir de ese momento, toda edición diaria (seudónimos, fotos, fichas PDF, altas/bajas) se hace desde `admin.multisolucionesplafonesymurosdelsur.com`.

---

## 4. Estrategia de Trabajo con Antigravity CLI y Trazabilidad

### Manejo de Agentes (Orchestrator Híbrido)
- **Planner (Gemini Neon High):** Al inicio de cada fase, lee el archivo de especificación (`docs/specs/0X-fase.md`), diseña la lista exacta de archivos a crear/modificar y propone el plan. **No se ejecuta código hasta aprobar su plan.**
- **Executor (Gemini Carbon Medium):** Implementa el plan aprobado paso a paso respetando las skills de `.agents/skills/`.
- **Modo directo:** Para ajustes puntuales (un margen, un texto, un color), usar directamente el modelo Executor en una sesión corta.

### Trazabilidad del Proyecto
- **Capa de gestión:** **GitHub Issues + GitHub Projects (Kanban)** agrupados en 5 Milestones (una por fase). Cada commit referencia su issue (ej. `feat(catalog): add alias fuzzy search (#14)`).
- **Capa técnica (Definition of Done):** Ninguna tarea se marca como completada hasta pasar:
  1. `npm run typecheck` (0 errores de TypeScript).
  2. `npm run lint` (0 errores de estilo/sintaxis).
  3. `npm run test` (pruebas unitarias en verde).
  4. `npm run build` (compilación limpia de Astro + generación de `_redirects`).
  5. Revisión visual en móvil (`375px`) y escritorio (`1440px`) sin desbordamiento horizontal ni errores en consola.

---

## 5. Plan de Acción por Fases

### Fase 0: Preparación, Repo y Sanity Studio
- Crear repositorio en GitHub con estructura `web/` y `studio/`, `.gitignore` blindado y Quality Gates (TypeScript, Biome/ESLint, Vitest).
- Configurar proyecto en Sanity CMS, crear esquemas en español (`Producto` con soporte para `previousPaths`, `Categoría`, `Obra`, `Configuración del Sitio`) y desplegar `/studio` en `admin.multisolucionesplafonesymurosdelsur.com` con `noindex`.
- Construir y probar `scripts/migrate-csv.ts` con `Productos_MPYMDS.csv` e importar el catálogo inicial.

### Fase 1: Design System, Layout Base y Landing Page
- Definir `tokens.css` (azul/rojo de `logo_mpms.png`, `border-radius: 0`, 3 estados de botón) y componentes base en `components/ui/`.
- Construir `BaseLayout.astro` con `<ClientRouter />` (respetando `prefers-reduced-motion`), Header adaptativo (barra horizontal PC / burger móvil con soporte `Esc`), Footer, `/aviso-de-privacidad` y página `404`.
- Implementar la Landing Page: carrusel *fade* de 3 diapositivas, resumen de categorías, bloque de cobertura peninsular, marcas y sección de ubicación con mapa diferido + Google Maps/Waze.

### Fase 2: Catálogo de Materiales y Búsqueda Inteligente
- Implementar el Patrón Repositorio (`sanity.adapter.ts`) y `features.ts` (`showPrices: false`).
- Construir `/materiales` y las páginas dedicadas por categoría `/materiales/[category]` con buscador tolerante a acentos + seudónimos sincronizado con el parámetro de URL `?q=`.
- Construir la página estática dedicada `/materiales/[category]/[slug]` (móvil y escritorio, sin cajones ni modales) con migas de pan, tabla de variantes en HTML estático, *placeholder* limpio sin foto, botón condicional de ficha PDF y CTA a WhatsApp prellenado.
- Implementar `scripts/generate-redirects.ts` en el pipeline de build para generar `dist/_redirects` (`301`) a partir de `previousPaths` y verificar un cambio de categoría.

### Fase 3: Catálogo de Obras, SEO/GEO y Seguridad
- Implementar `/obras` con filtro por año (`2026+`), galería de imágenes/planos y botón de descarga del PDF del portafolio.
- Integrar datos estructurados JSON-LD (`HardwareStore`, `CollectionPage`, `Product`, `BreadcrumbList`, `FAQPage`), `sitemap.xml` (incluyendo categorías y productos) y `robots.txt`.
- Configurar `_headers` de seguridad en Cloudflare Pages, Webhook de reconstrucción automática desde Sanity y Cloudflare Web Analytics.

### Fase 4: Calculadora de Materiales y QA Final
- Definir con la empresa la variante final de la calculadora (Asistente hacia WhatsApp vs. Estimador con tablas de rendimiento validadas).
- Implementar `/calculadora` en `features/calculator/` con pruebas unitarias de sanitización y formato de mensaje.
- Ejecutar auditoría final de Lighthouse ($\ge 90$), pruebas Playwright en móvil/escritorio y capacitación breve al equipo de la empresa para usar `admin.multisolucionesplafonesymurosdelsur.com`.