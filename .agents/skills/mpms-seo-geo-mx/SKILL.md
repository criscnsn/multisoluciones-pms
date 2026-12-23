---
name: mpms-seo-geo-mx
description: Optimización SEO local (Mérida y Península de Yucatán), GEO para motores con IA, datos estructurados JSON-LD, sitemap, robots.txt, analítica sin cookies y cumplimiento legal LFPDPPP México. Activar al crear layouts, páginas, metadatos, rutas o textos legales.
---

# SEO Local, GEO y Marco Legal — MPMS

## Metadatos Obligatorios por Ruta
Cada página en `web/src/pages/` debe definir dinámicamente mediante `BaseLayout.astro`:
- `<title>` único y descriptivo (incluyendo contexto local en páginas clave, ej. *"Paneles de Tablaroca en Mérida | Multisoluciones Plafones y Muros del Sur"*).
- `<meta name="description">` clara y concisa (140–160 caracteres).
- `<link rel="canonical" href="[https://multisolucionesplafonesymurosdelsur.com/](https://multisolucionesplafonesymurosdelsur.com/)..." />`.
- Etiquetas Open Graph (`og:title`, `og:description`, `og:type`, `og:url`, `og:image`, `og:locale="es_MX"`).

## Rastreo e Indexación
- Generar `sitemap.xml` automáticamente en build incluyendo: Inicio, `/materiales`, todas las páginas `/materiales/[category]`, todas las fichas activas `/materiales/[category]/[slug]`, `/obras`, `/calculadora` y `/aviso-de-privacidad`.
- Configurar `web/public/robots.txt` apuntando al sitemap y excluyendo rutas internas si existieran.
- En el subdominio `admin.multisolucionesplafonesymurosdelsur.com` (`/studio`), garantizar siempre `noindex, nofollow`.

## Datos Estructurados JSON-LD (Schema.org)
Inyectar JSON-LD válido y sin campos vacíos según la ruta:
1. **Inicio / Global (`HardwareStore` / `LocalBusiness`):**
   - Nombre oficial, dirección exacta (`C. 86 entre Calle 171-B, Emiliano Zapata Sur III, 97297 Mérida, Yuc.`), teléfono principal de ventas y horarios.
   - `areaServed`: declarar explícitamente **Yucatán, Campeche, Quintana Roo y Tabasco**.
2. **Páginas de categoría (`/materiales/[category]`):** `CollectionPage` + `BreadcrumbList`.
3. **Fichas de producto (`/materiales/[category]/[slug]`):**
   - `Product` (nombre, SKU/código interno, descripción, categoría, imagen si existe, marca si aplica) **SIN bloque `offers` ni precio**.
   - `BreadcrumbList` (`Inicio > Materiales > [Categoría] > [Producto]`).
4. **GEO (AI Overviews / Respuestas de IA):**
   - Incluir un bloque de preguntas frecuentes claras y verificables (envíos a la península, cobertura, facturación, asesoría de materiales) respaldado por esquema `FAQPage`.

## Rendimiento Web y Analítica
- Primera imagen del Hero: `fetchpriority="high"` y carga inmediata (`loading="eager"`).
- Resto de imágenes (catálogo, obras, mapas embebidos): `loading="lazy"` y formatos modernos (`WebP`/`AVIF`).
- Analítica: integrar **Cloudflare Web Analytics** (sin cookies, sin banner intrusivo).

## Cumplimiento Legal México (LFPDPPP)
- Incluir ruta `/aviso-de-privacidad` enlazada desde el footer con: identidad y domicilio de la empresa en Mérida, datos recibidos voluntariamente vía WhatsApp o correo de facturación (nombre, teléfono, constancia/datos fiscales), finalidades (cotización, envíos, facturación) y correo de contacto para ejercer derechos **ARCO**.
- Incluir avisos discretos en catálogo y footer:
  - Imágenes de carácter ilustrativo; especificaciones sujetas a ficha técnica del fabricante.
  - Disponibilidad y cotizaciones sujetas a confirmación con un asesor.
  - Las fichas técnicas pertenecen a sus respectivos fabricantes y se comparten con fines informativos.