# Borrador Conceptual Final — Multisoluciones Plafones y Muros del Sur

## 1. Contexto del Negocio
**Multisoluciones Plafones y Muros del Sur** es una empresa especializada en la venta de materiales para construcción ligera (tablaroca/paneles de yeso, perfiles galvanizados —canales, postes, ángulos—, compuestos/pastas, yeso, tornillería, herramientas, brocas, cintas, etc.) y en la ejecución de soluciones e instalaciones con este tipo de sistemas (plafones, muros divisorios y diseño de interiores).

- **Ubicación (sucursal única):** C. 86 entre Calle 171-B, Emiliano Zapata Sur III, 97297 Mérida, Yucatán, México.
- **Cobertura de envíos:** Toda la Península de Yucatán (Yucatán, Campeche, Quintana Roo/Cancún) y envíos realizados hasta Tabasco.
- **Marcas comerciales:** Destacar únicamente las marcas que la empresa comercializa realmente (como **Panel Rey**).
- **Canales actuales de venta y contacto:**
  - **WhatsApp y llamadas telefónicas:** Se utilizará **un único número principal de cotizaciones** en la web pública para evitar confusión en el cliente.
  - **Correo electrónico:** Recepción de datos fiscales de clientes que requieran facturación.
  - **Redes sociales y presencia actual:** Estados de WhatsApp, Facebook (orgánico y pauta) y directorios externos (`localizamateriales.com.mx`, `codigo-postal.mx`, `horario.mx`).

## 2. Propósito y Alcance del Sitio Web
La página web estará enfocada en la **comercialización, difusión técnica y agilización de ventas hacia WhatsApp**, bajo un modelo informativo y de catálogo (sin e-commerce en esta etapa):

- **Qué SÍ incluye esta versión:**
  - Catálogo digital autoadministrable (~250 productos con variantes de calibre/medida), buscador por nombre técnico y seudónimos coloquiales, y descarga de fichas técnicas de fabricantes.
  - Posicionamiento orgánico local (**SEO**) para búsquedas genéricas (ej. *"materiales de construcción ligera Mérida"*, *"tablaroca Yucatán"*) y optimización para motores de respuesta con IA (**GEO**).
  - Sección de cobertura de envíos, ubicación con accesos directos a navegación (Google Maps / Waze) y contacto directo a WhatsApp.
  - Catálogo web nativo de obras realizadas (2026 en adelante) + descarga del portafolio en PDF.
  - Calculadora/asistente de materiales (en fase final del proyecto).
  - Panel de administración privado en subdominio propio para que el personal de la empresa gestione el catálogo sin depender de un desarrollador.
- **Qué NO incluye esta versión (pero quedará arquitectónicamente preparado):**
  - Carrito de compras ni pasarela de pagos en línea.
  - **Precios visibles:** Por volatilidad del acero/tableros y manejo de promociones o tarifas diferenciadas, **ningún precio será visible en la web ni expuesto en el código/API pública**.

## 3. Identidad Visual y Reglas de Diseño
- **Paleta de colores:** Azul y rojo institucionales extraídos de `logo_mpms.png` (definidos mediante *design tokens* semánticos, nunca con códigos hexadecimales sueltos) para enmarcar zonas y acciones; gris claro y blanco para superficies; negro/gris oscuro para texto base.
- **Referentes visuales (inspiración de estructura y flujo):** Panel Rey (`panelrey.com`) y USG México (`usg.com/es-MX`).
- **Principios obligatorios:**
  - Estética industrial, firme y profesional basada en cuadriláteros y retícula limpia.
  - Bordes rectos (`border-radius: 0px`, máximo `2px`) con divisores sutiles (`1px`) y espaciado interno consistente (`padding`/`gap` equilibrado, evitando apelotonamientos).
  - Botones con **3 estados explícitos**: base, *hover* (cambio limpio de color) y *active/pressed* (cambio limpio de color), con jerarquía clara entre primarios y secundarios.
  - Diseño *responsive* fluido para móvil, tablet, laptop y monitor usando `rem`, `clamp()`, CSS Grid/Flexbox y `max-width` en contenedores (sin anchos fijos en `px` que provoquen desbordamiento horizontal).
- **Anti-patrones estrictamente prohibidos:**
  - Bordes excesivamente redondeados.
  - Color morado o efectos neón.
  - Efectos de brillo/resplandor (*glow*) en texto, botones o imágenes.
  - Efecto *"mamushka"* (tarjetas anidadas dentro de otras tarjetas que roban espacio visual).
  - *Pills* o etiquetas decorativas falsas sin vínculo real (ej. *"En vivo"*, *"Activo"*).

## 4. Estructura y Zonas del Sitio

### 4.1. Navegación
- **Móvil:** Barra superior limpia con logo, acceso directo a WhatsApp y menú *burger* desplegable.
- **Escritorio (PC/Laptop):** Barra superior horizontal visible con accesos directos a `Materiales`, `Obras`, `Calculadora`, `Ubicación` y `Contacto`, más botón destacado de cotización por WhatsApp.

### 4.2. Landing Page (Inicio)
- **Hero con carrusel de transición *fade*:** 3 diapositivas iniciales (Envíos a la Península, Materiales de construcción ligera y Ubicación en Mérida) con indicadores de puntos debajo, pausa en interacción y respeto a `prefers-reduced-motion`. El encabezado principal (`H1`) y el CTA principal deben mantener legibilidad constante.
- **Bloques clave:** Resumen de categorías principales, bloque dedicado de cobertura de envíos (Yucatán, Campeche, Cancún/Q. Roo y Tabasco), marcas comercializadas, muestra destacada de obras y acceso rápido a ubicación/contacto.

### 4.3. Catálogo de Materiales (`/materiales` y `/materiales/[category]/[category]/[slug]`)
- **Buscador inteligente:** Ubicado en la parte superior; busca por nombre técnico, código interno, categoría y **seudónimos coloquiales** (ej. *"cinta malla"* para *cinta de fibra de vidrio*), siendo tolerante a acentos y errores tipográficos leves.
- **Filtros:** Vista general ("Todos") y filtrado por categoría (Paneles, Metales/Perfiles, Compuestos/Pastas, Tornillería, Herramientas, Brocas, Otros, etc.).
- **Navegación y visualización de detalle (páginas dedicadas indexables):**
  - El catálogo se organiza en tres niveles de URLs estáticas e indexables:
    - `/materiales`: Vista general del catálogo con buscador global (por nombre técnico y seudónimos) y acceso directo a todas las categorías.
    - `/materiales/[category]`: Página dedicada por categoría (ej. `/materiales/paneles`, `/materiales/perfiles-galvanizados`) con metadatos SEO propios y filtrado rápido.
    - `/materiales/[category]/[slug]`: Página individual de cada producto, compartible directamente por WhatsApp e indexable en Google.
  - Al pulsar **"Ver detalle"** (tanto en móvil como en escritorio), el usuario navega a la página dedicada del producto sin cajones deslizables ni popups superpuestos, aprovechando el 100% del espacio en pantalla.
  - La transición entre el listado y el detalle utilizará **View Transitions** nativas de Astro para mantener fluidez visual, conservando el botón "Atrás" del navegador y el texto buscado en el catálogo mediante parámetros de URL (`?q=...`).
  - Cada página individual mostrará: migas de pan (*breadcrumb*) para volver a la categoría o al catálogo, imagen del producto (o *placeholder* técnico limpio si aún no tiene foto), código interno, descripción y especificaciones técnicas (medidas, composición, calibre, tabla de variantes), enlace de descarga de ficha técnica PDF (solo si existe) y botón destacado de **"Cotizar este material por WhatsApp"** con el nombre y código precargados.

### 4.4. Catálogo de Obras (`/obras`)
- Sección web nativa para visualizar proyectos ejecutados, filtrable por año (`2026`, `2027`, etc.) y tipo de trabajo.
- Cada obra incluirá: título, breve descripción, fechas de inicio y cierre, galería de imágenes originales optimizadas y planos.
- Incluirá un botón opcional para descargar el portafolio completo en PDF.

### 4.5. Calculadora de Materiales (`/calculadora`) — Fase Final
*Nota: El nombre definitivo y la variante final se confirmarán con la empresa antes de iniciar su fase de desarrollo. Se registran ambas visiones:*
- **Visión Empresa:** Inspirada en la calculadora de Panel Rey, pero simplificada para usuarios sin formación técnica. El usuario indica si es **constructor** (solo materiales) o **cliente regular** (incluye herramientas básicas), elige el tipo de construcción (muro, plafón, etc.) e ingresa medidas básicas. Al final obtiene una lista estimada de materiales con opción para guardar imagen o cotizar por WhatsApp.
- **Visión Alternativa (Asistente de Cotización):** Mantiene el mismo flujo guiado simple (perfil de cliente, tipo de proyecto y medidas básicas), pero al finalizar no calcula cantidades automáticas —evitando errores por calibres, alturas o desperdicios— y presenta un botón **"Quiero una cotización de esto"** que abre WhatsApp (`wa.me`) con un mensaje estructurado listo para que un asesor realice el cálculo exacto.
- **Enfoque sugerido:** Iniciar con el asistente guiado hacia WhatsApp y habilitar el cálculo estimativo únicamente cuando la empresa entregue y valide por escrito las tablas de rendimiento por $m^2$.

### 4.6. Ubicación, Footer, Legal y Página 404
- **Ubicación:** Mapa ligero con carga diferida (`lazy`) + botones directos a Google Maps y Waze.
- **Footer:** Dirección completa, horarios, número principal de WhatsApp/llamadas, correo de facturación, enlaces de navegación y enlace a `/aviso-de-privacidad`.
- **Página 404:** Diseño coherente con la marca que informe que la ruta no existe y ofrezca accesos rápidos al Inicio, Catálogo de Materiales y WhatsApp.