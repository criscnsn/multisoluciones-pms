---
name: mpms-qa-security-dod
description: Controles de seguridad HTTP, sanitización de enlaces, manejo seguro de errores, pruebas automatizadas y Definition of Done obligatorio antes de cerrar cualquier tarea o fase. Activar al revisar código, configurar despliegue, escribir tests o dar por concluida una tarea.
---

# QA, Seguridad y Definition of Done — MPMS

## Seguridad Obligatoria
1. **Manejo seguro de errores (separación estricta):**
   - **NUNCA** mostrar *stack traces*, errores internos de librerías, consultas GROQ ni rutas del sistema al usuario final.
   - Si falla una sección (ej. carga de ficha PDF o mapa), mostrar un mensaje claro y breve con un botón de respaldo hacia el WhatsApp principal de cotizaciones.
2. **Sanitización de URLs y parámetros:**
   - Toda cadena interpolada en enlaces `[https://wa.me/](https://wa.me/)<numero>?text=...` o en el parámetro `?q=` debe limpiarse y codificarse con `encodeURIComponent()`.
   - Usar únicamente el número principal de cotizaciones definido en `web/src/config/company.ts`.
3. **Enlaces externos seguros:**
   - Todo enlace externo (WhatsApp, Facebook, Google Maps, Waze, PDFs externos) debe llevar `target="_blank" rel="noopener noreferrer"`.
4. **Cabeceras HTTP (`web/public/_headers` para Cloudflare Pages):**
   - Configurar: `Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY` y `Referrer-Policy: strict-origin-when-cross-origin`.
5. **Higiene de Git y secretos:**
   - Verificar que `.gitignore` bloquee `Productos_MPYMDS.csv`, `*.csv` sensibles, `*.xlsx`, `*.ndjson` y `.env*`.
   - Ninguna llave privada ni token de escritura de Sanity puede existir en `web/src/` (el sitio público solo realiza lecturas de datos públicos sin precios).

## Estándares de Código y Pruebas
- **TypeScript estricto:** `"strict": true` en `tsconfig.json`. Prohibido usar `any` implícito o explícito (usar `unknown` + validación Zod cuando haga falta).
- **Linter/Formateador:** Biome (o ESLint + Prettier) sin advertencias bloqueantes.
- **Pruebas unitarias obligatorias (Vitest):**
  - Búsqueda por nombre oficial, código interno, seudónimos (`aliases`), texto sin acentos y errores tipográficos leves.
  - Generador de enlaces de WhatsApp (codificación correcta, caracteres especiales y sin inyección de parámetros).
  - Parser de migración CSV usando únicamente `scripts/fixtures/productos_mock.csv`.
- **Pruebas visuales/E2E (Playwright):**
  - Validar en `375px` (móvil) y `1440px` (escritorio): cero desbordamiento horizontal (`scrollWidth <= clientWidth`), cero errores en consola del navegador y navegación completa desde `/materiales` hasta `/materiales/[category]/[slug]`.

## Definition of Done (Checklist de Cierre)
No marcar ninguna tarea o fase como completada hasta ejecutar y confirmar en verde:
1. `npm run typecheck` (0 errores).
2. `npm run lint` (0 errores).
3. `npm run test` (100% de pruebas unitarias pasando).
4. `npm run build` (compilación limpia de Astro + generación correcta de `dist/_redirects`).
5. Verificación visual y de accesibilidad básica (`Tab`, `Enter`, `Esc` en menú móvil) en `375px` y `1440px`.
6. Revisión de `git status` confirmando que no hay archivos sensibles sin ignorar.