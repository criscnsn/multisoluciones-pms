---
name: mpms-catalog-architecture
description: Arquitectura modular (Patrón Repositorio), rutas estáticas jerárquicas de Astro, integración con Sanity CMS, buscador por seudónimos, migración desde Productos_MPYMDS.csv y redirecciones 301. Activar al tocar datos, esquemas, scripts, buscador, catálogo u obras.
---

# Arquitectura de Catálogo y Datos — MPMS

## Principio de Desacoplamiento (Fácil Refactorización)
Mantener estrictamente separadas tres capas dentro de `web/src/`:
1. **UI (`components/ui/`, `features/`, `pages/`):** Solo presenta datos. Nunca importa SDKs de Sanity ni conoce su formato interno.
2. **Dominio (`domain/`):** Interfaces TypeScript y esquemas **Zod** agnósticos al CMS (`Product`, `ProductVariant`, `Category`, `ProjectWork`, `SiteSettings`).
3. **Adaptador (`data/repository.ts`, `data/sanity.adapter.ts`):** Implementa la interfaz del repositorio, valida cada respuesta con Zod y transforma documentos de Sanity al modelo de dominio.

- **Configuración centralizada:** Datos globales en `web/src/config/company.ts` (never hardcoded in JSX).
- **Feature Flags (`web/src/config/features.ts`):** Mantener `showPrices: false` y `enableCart: false` para habilitar precios o e-commerce en el futuro sin reescribir la UI.

## Regla de Cero Exposición de Precios y Datos Internos
- **PROHIBIDO** incluir, almacenar en Sanity o exponer en HTML/JSON/API las columnas: `clave_sat`, `precio_publico`, `precio_mayoreo`, `precio_sub`, `iva`, `precio_neto_2` o datos de clientes.
- `Productos_MPYMDS.csv` y cualquier `.ndjson` generado deben estar siempre en `.gitignore`. Solo se versiona `scripts/fixtures/productos_mock.csv` (5 filas ficticias) para pruebas unitarias.

## Rutas Estáticas del Catálogo (Astro SSG)
- `/materiales`: Catálogo general con buscador global y acceso a categorías.
- `/materiales/[category]`: Página dedicada por categoría con encabezado, descripción breve, conteo y listado filtrado.
- `/materiales/[category]/[slug]`: Página dedicada de detalle del producto (móvil y escritorio, sin cajones ni modales).
- Habilitar `<ClientRouter/>` en `BaseLayout.astro` respetando `prefers-reduced-motion`.
- **Estado de búsqueda en URL:** Sincronizar el input del buscador con `?q=` para conservar la búsqueda al regresar desde una ficha de producto.

## Reglas de Producto, Búsqueda y Fallbacks
- **Búsqueda tolerante (`features/catalog/utils/search.ts`):** Usar Fuse.js o MiniSearch normalizando acentos y mayúsculas. Indexar: `name`, `code`, `categoryName` y `aliases` (seudónimos coloquiales como `"cinta malla"`).
- **Variantes y campos opcionales:**
  - Renderizar variantes (calibre, espesor, medida, peso opcional) en tabla HTML estática (`0 KB` de JS).
  - Si un producto **no tiene foto**, mostrar un *placeholder* técnico limpio por categoría (nunca ícono roto).
  - Si un producto **no tiene ficha técnica PDF**, ocultar por completo el botón de descarga.
  - Si el campo `peso` viene vacío, omitir esa fila/columna limpiamente.
- **Preservación de URLs (`301`):**
  - El esquema `Product` incluye `previousPaths?: string[]`.
  - Durante `npm run build`, `scripts/generate-redirects.ts` genera `dist/_redirects` con líneas `<ruta-anterior> /materiales/<categorySlug>/<slug> 301`.

## Migración Inicial (`scripts/migrate-csv.ts`)
- Leer `Productos_MPYMDS.csv` fila por fila.
- Detectar filas divisoras de categoría (ej. `Paneles`, `Compuestos`) y asignar esa categoría a los productos siguientes.
- Generar `categorySlug` y `slug` únicos y limpios (ASCII sin acentos, en minúsculas y separados por guiones).
- Validar cada registro con Zod antes de escribir `productos.ndjson` para importación única en Sanity.

## Panel Autoadministrable (`/studio`)
- Proyecto independiente de Sanity Studio en español para desplegar en `admin.multisolucionesplafonesymurosdelsur.com`.
- Esquemas: `Producto` (con `isActive`, `aliases`, `variants`, `previousPaths`, `image`, `datasheet`), `Categoría`, `Obra` (con año `2026+`, galería, planos, fechas y PDF opcional) y `Configuración del Sitio`.