# Especificación de Requerimientos (RF y RNF)

## 1. Requerimientos Funcionales (RF)

### 1.1. Sitio Público y Navegación
- **RF-01 (Navegación adaptativa):** El sistema debe mostrar una barra de navegación horizontal en escritorio y un menú *burger* desplegable en móvil, con acceso a Inicio, Materiales, Obras, Calculadora, Ubicación y Contacto.
- **RF-02 (Landing Page):** Debe presentar un carrusel de 3 diapositivas con transición *fade* e indicadores de posición, seguido de bloques claros de categorías, cobertura de envíos peninsulares, marcas manejadas y contacto.
- **RF-03 (Contacto directo):** Todos los botones de cotización deben abrir WhatsApp (`https://wa.me/...`) apuntando al número principal de cotizaciones, con un mensaje prellenado y correctamente codificado según el contexto (consulta general, producto específico o asistente de calculadora).
- **RF-04 (Ubicación):** Debe mostrar la dirección exacta en Mérida, un mapa embebido de carga diferida y botones externos para abrir la ruta en Google Maps y Waze.
- **RF-05 (Página 404):** Cualquier ruta inexistente debe renderizar una página 404 personalizada con navegación de rescate hacia el catálogo y contacto.

### 1.2. Catálogo de Materiales
- **RF-06 (Catálogo general y páginas de categoría):** El usuario debe poder explorar todos los productos activos desde `/materiales` y acceder a rutas estáticas dedicadas por categoría (`/materiales/[category]`), cada una con encabezado, descripción breve, conteo de artículos y listado filtrado.
- **RF-07 (Búsqueda tolerante, por seudónimos y estado en URL):** El buscador debe encontrar coincidencias por nombre oficial, código interno, categoría y lista de seudónimos coloquiales, ignorando mayúsculas, acentos y errores menores de escritura. El término buscado debe reflejarse en la URL (`?q=...`) para conservar el filtro activo al regresar desde una ficha de producto.
- **RF-08 (Página dedicada de detalle de producto):** Cada producto debe contar con su propia página estática indexable en `/materiales/[category]/[slug]` tanto en móvil como en escritorio (sin cajones ni modales superpuestos). Debe incluir migas de pan (`Inicio > Materiales > [Categoría] > [Producto]`), imagen principal, código interno, descripción técnica, ficha técnica descargable en PDF (si existe) y botón destacado **"Cotizar este material por WhatsApp"** con código y nombre del producto precargados.
- **RF-09 (Variantes y atributos opcionales):** El catálogo debe soportar productos con variantes (calibre, espesor, medida) y manejar de forma limpia campos opcionales: omitir peso cuando no aplique, mostrar un *placeholder* técnico sobrio por categoría si falta fotografía y ocultar el botón de ficha técnica si no hay PDF cargado.
- **RF-10 (Ocultamiento total de precios y datos internos):** La interfaz pública y las respuestas de datos no deben mostrar ni incluir precios públicos, de mayoreo, subdistribuidor ni claves SAT.
- **RF-11 (Preservación de enlaces mediante redirecciones 301):** El modelo de producto en Sanity CMS debe incluir un campo opcional de rutas anteriores (`previousPaths`) para generar automáticamente redirecciones `301` en el archivo `_redirects` de Cloudflare Pages si un artículo cambia de categoría o *slug*.

### 1.3. Catálogo de Obras y Calculadora
- **RF-12 (Portafolio de obras):** Debe listar obras realizadas con filtro por año (`2026`, `2027`...) y vista de detalle con descripción, fechas, galería de imágenes/planos y enlace opcional de descarga del PDF completo.
- **RF-13 (Calculadora / Asistente — Fase Final):** Debe ofrecer un flujo guiado por pasos según perfil de cliente, tipo de trabajo y medidas básicas, culminando en un enlace de cotización a WhatsApp (y opcionalmente lista estimada/imagen en caso de aprobarse la Visión Empresa).

### 1.4. Panel Autoadministrable (Sanity Studio)
- **RF-14 (Gestión de catálogo sin código):** El personal autorizado debe poder iniciar sesión en `admin.multisolucionesplafonesymurosdelsur.com` para crear, editar, ocultar/mostrar productos, gestionar seudónimos, subir imágenes y adjuntar fichas técnicas en PDF.
- **RF-15 (Gestión de obras y datos globales):** El panel debe permitir agregar nuevas obras por año y actualizar datos de contacto/horarios sin intervención de desarrollo.
- **RF-16 (Publicación automática):** Al publicar cambios en el panel, un Webhook debe disparar automáticamente la reconstrucción y despliegue del sitio público en Cloudflare Pages.

### 1.5. Migración Inicial de Datos
- **RF-17 (Script de importación desde CSV):** Debe existir un script reproducible que lea `Productos_MPYMDS.csv`, detecte las filas divisoras de categoría, valide cada registro con esquemas estrictos y genere el archivo `.ndjson` para la carga inicial en Sanity.

---

## 2. Requerimientos No Funcionales (RNF)

### 2.1. Rendimiento y Experiencia Móvil
- **RNF-01 (Core Web Vitals):** El sitio debe alcanzar puntajes >= 90 en Lighthouse (Performance, Accessibility, Best Practices y SEO) tanto en móvil como en escritorio.
- **RNF-02 (Optimización en redes móviles de obra):** Todas las imágenes deben servirse en formatos modernos (`WebP`/`AVIF`) con `loading="lazy"` (excepto la primera imagen del Hero, que usará `fetchpriority="high"`).
- **RNF-03 (Ergonomía táctil):** Todos los botones y controles interactivos en móvil deben tener un área táctil mínima de `44x44px`.
- **RNF-04 (Transiciones de navegación respetuosas):** La navegación entre `/materiales`, `/materiales/[category]` y `/materiales/[category]/[slug]` utilizará `<ClientRouter />` (View Transitions de Astro) y desactivará las animaciones automáticamente cuando el usuario tenga activo `prefers-reduced-motion`.

### 2.2. SEO, GEO y Analítica
- **RNF-05 (Metadatos y Sitemap):** Cada página debe generar `<title>`, `<meta name="description">`, URL canónica, etiquetas Open Graph, `robots.txt` y `sitemap.xml` automático incluyendo rutas principales, páginas de categoría (`/materiales/[category]`) y fichas individuales (`/materiales/[category]/[slug]`).
- **RNF-06 (Datos estructurados JSON-LD):** Implementar esquemas `HardwareStore`/`LocalBusiness` (con `areaServed` para Yucatán, Campeche, Quintana Roo y Tabasco), `CollectionPage` en páginas de categoría, `Product` (sin oferta de precio) en fichas individuales, `BreadcrumbList` y `FAQPage`.
- **RNF-07 (Analítica sin cookies):** Integrar Cloudflare Web Analytics para medir tráfico y páginas consultadas sin rastreo invasivo ni necesidad de banner de cookies.

### 2.3. Seguridad y Manejo de Errores
- **RNF-08 (Separación de errores):** Nunca exponer *stack traces*, mensajes internos de librerías ni rutas del sistema al usuario final. Ante fallos en un bloque (ej. carga de ficha o mapa), mostrar un mensaje amigable con botón de respaldo hacia WhatsApp.
- **RNF-09 (Cabeceras HTTP de seguridad):** Configurar en Cloudflare Pages las cabeceras `Content-Security-Policy (CSP)`, `Strict-Transport-Security (HSTS)`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY` y `Referrer-Policy`.
- **RNF-10 (Sanitización y enlaces externos):** Todos los parámetros insertados en URLs de WhatsApp o búsquedas deben sanitizarse con `encodeURIComponent()`. Todo enlace externo debe incluir `target="_blank" rel="noopener noreferrer"`.
- **RNF-11 (Protección de datos sensibles):** El archivo `Productos_MPYMDS.csv` y cualquier `.ndjson` generado deben permanecer en `.gitignore`. El subdominio `admin.*` debe tener `noindex, nofollow` y control de acceso por roles (Editor / Administrador).

### 2.4. Mantenibilidad, Refactorización y Accesibilidad
- **RNF-12 (Arquitectura desacoplada):** El código debe separar estrictamente UI, dominio y fuente de datos (Patrón Repositorio) y usar *feature flags* (ej. `showPrices: false`) para habilitar precios o e-commerce en el futuro sin reescribir la interfaz.
- **RNF-13 (Calidad de código):** Uso obligatorio de TypeScript en modo estricto (`strict: true`, sin `any`), formateo/linting automatizado y pruebas unitarias para la lógica de búsqueda y generación de enlaces WhatsApp.
- **RNF-14 (Accesibilidad WCAG AA):** Contraste mínimo de `4.5:1` en textos, navegación completa por teclado (`Tab`, `Enter` y `Esc` para cerrar el menú móvil desplegable) y atributos ARIA en carrusel, navegación y filtros.

### 2.5. Cumplimiento Legal (México — LFPDPPP)
- **RNF-15 (Aviso de Privacidad):** Incluir la ruta `/aviso-de-privacidad` detallando identidad/domicilio de la empresa, tratamiento de datos recibidos vía WhatsApp o correo de facturación y medio de contacto para ejercer derechos ARCO.
- **RNF-16 (Avisos informativos):** Indicar de forma discreta en catálogo y footer que las imágenes son ilustrativas, las cotizaciones están sujetas a confirmación con un asesor y las fichas técnicas pertenecen a sus respectivos fabricantes.