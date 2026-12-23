# Especificación Fase 0 — Preparación, Repositorio, Sanity Studio y Migrador CSV

## 1. Objetivo de la Fase
Dejar lista y verificada la infraestructura base del proyecto **Multisoluciones Plafones y Muros del Sur** antes de construir la interfaz pública:
1. Higiene de repositorio con `.gitignore` blindado antes del primer commit.
2. Sitio público en `web/` con Astro (SSG), TypeScript estricto, Tailwind CSS, ESLint + Prettier, Vitest y capa de dominio desacoplada (Patrón Repositorio).
3. Panel autoadministrable en `studio/` con Sanity Studio en español, bloqueo `noindex` y los 4 esquemas de datos (`product`, `category`, `projectWork`, `siteSettings`) sin ningún campo de precios ni clave SAT.
4. Pipeline local reproducible de migración (`scripts/migrate-csv.ts`) validado con Zod y probado con Vitest sobre datos ficticios (`scripts/fixtures/productos_mock.csv`).

---

## 2. Decisiones Técnicas Registradas

### 2.1. Higiene de Datos Sensibles
- `.gitignore` excluye por completo `idea/`, `Productos_MPYMDS.*`, cualquier `*.csv` (con excepción explícita de `!scripts/fixtures/productos_mock.csv`), `*.xlsx`, `*.xls`, `*.ndjson` y `.env*` (permitiendo únicamente `*.env.example`).
- Ningún esquema de Sanity ni modelo de dominio en `web/src/domain/` contiene campos de `clave_sat`, `precio_publico`, `precio_mayoreo`, `precio_sub`, `iva` ni `precio_neto_2`.
- `scripts/migrate-csv.ts` rechaza la ejecución si detecta encabezados prohibidos relacionados con precios, SAT o clientes.

### 2.2. Reglas Exactas del CSV (`idea/Productos_MPYMDS.csv`)
- **Encabezado esperado:** `,CODIGO ,DESCRIPCION ,PESO` (delimitado por coma, tolerando columna inicial vacía y espacios sobrantes).
- **Detección de categoría:** Toda fila con texto en `DESCRIPCION` pero con `CODIGO` y `PESO` vacíos (ej. `,,PANELES,`) se interpreta como divisor de categoría y se asigna a los productos subsecuentes.
- **Códigos sin descripción:** Toda fila con `DESCRIPCION` vacía (aunque tenga `CODIGO`) se omite limpiamente y se reporta en el conteo del resumen.
- **Peso en kilogramos:** Valores numéricos con hasta 3 decimales (ej. `24.500` -> `24.5`). Si viene vacío o en `0.000`, el campo `weightKg` se omite del documento.
- **Calibre en el nombre:** Cada fila válida con código y descripción se importa como un documento `product` individual; el campo `variants` queda disponible en Sanity Studio para agrupar variantes manualmente cuando el equipo lo requiera.

### 2.3. Cambio Seguro de Código Interno en Sanity
- El `_id` de cada producto importado (`product-<hash16>`) está **desacoplado** del campo `code` y el `slug` se genera a partir de `name`.
- En `studio/schemas/product.ts`, el campo `code` ejecuta una validación asíncrona GROQ que permite cambiar el código de un producto **únicamente si el nuevo código no existe** en ningún otro producto (comparación insensible a mayúsculas/minúsculas y excluyendo el par borrador/publicado del propio documento).
- Se incluye `previousCodes` (opcional) para conservar trazabilidad en búsquedas si un artículo cambia de código, además de `previousPaths` para redirecciones `301` si cambia de categoría o `slug`.

### 2.4. Dominio Pendiente y Vinculación con Sanity ("Multisolucones PMS")
- Mientras se adquiere `multisolucionesplafonesymurosdelsur.com`, `PUBLIC_SITE_URL` se controla por variable de entorno (compatible con previews `*.pages.dev`).
- `studio/` cuenta con triple protección `noindex, nofollow` (HTML de Sanity Studio, `studio/public/robots.txt` y `studio/public/_headers`), lista tanto para despliegue temporal como para el subdominio definitivo `admin.multisolucionesplafonesymurosdelsur.com`.

---

## 3. Guía de Vinculación con Sanity e Importación Inicial (Ejecución Local)

1. **Crear/vincular proyecto dentro de la organización `"Multisolucones PMS"`:**
   ```bash
   cd studio
   npx sanity login
   npx sanity init --env .env
   ```
   *(Seleccionar la organización **Multisolucones PMS**, crear un proyecto nuevo con dataset público `production` y copiar el `projectId` resultante en `studio/.env` y `web/.env` a partir de sus respectivos `.env.example`).*

2. **Validar y convertir el CSV real en local (sin rastrear en Git):**
   ```bash
   # Desde la raíz del proyecto:
   npm run migrate:csv -- --input idea/Productos_MPYMDS.csv --dry-run
   npm run migrate:csv -- --input idea/Productos_MPYMDS.csv --output productos.ndjson
   ```

3. **Importar catálogo inicial a Sanity:**
   ```bash
   npx --prefix studio sanity dataset import ../productos.ndjson production
   ```

---

## 4. Criterios de Aceptación Verificables (Definition of Done — Fase 0)

- [x] **DoD-01 (Higiene Git):** `.gitignore` existe antes de `git init`. Al ejecutar `git status`, no aparecen `idea/`, `Productos_MPYMDS.csv`, ningún `*.ndjson` ni archivos `.env`.
- [x] **DoD-02 (Logo reubicado):** `web/public/logo_mpms.png` existe y la carpeta `public/` suelta de la raíz fue eliminada.
- [x] **DoD-03 (Typecheck 0 errores):** `npm run typecheck` finaliza con código `0` validando `scripts/`, `web/` (`astro check` + `tsc --noEmit`) y `studio/` (`tsc --noEmit`).
- [x] **DoD-04 (Linter y formato 0 errores):** `npm run lint` finaliza con código `0` ejecutando ESLint (con prohibición de `any`) y Prettier en `scripts/`, `web/` y `studio/`.
- [x] **DoD-05 (Pruebas unitarias al 100%):** `npm run test` pasa todas las pruebas en Vitest tanto para `scripts/__tests__/migrate-csv.test.ts` (usando únicamente `scripts/fixtures/productos_mock.csv`) como para `web/src/config/__tests__/features.test.ts`.
- [x] **DoD-06 (Compilación limpia):** `npm run build` compila sin errores el sitio estático Astro (`web/dist/`) y el bundle de Sanity Studio (`studio/dist/`).
- [x] **DoD-07 (Cero exposición de precios/SAT):** Verificado por tests y esquemas estrictos de Zod que ningún modelo, fixture ni salida `.ndjson` admite columnas de precios o clave SAT.
