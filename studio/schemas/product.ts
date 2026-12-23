import { defineArrayMember, defineField, defineType } from 'sanity';
import { slugifyForSanity, VALID_SLUG_REGEX } from '../utils/slugify';

const API_VERSION = '2025-02-19';

/**
 * Esquema de Producto en Sanity Studio.
 * REGLA DE SEGURIDAD (RF-10): PROHIBIDO agregar campos de precios (público, mayoreo, sub, IVA) o clave SAT.
 */
export const productType = defineType({
  name: 'product',
  title: 'Producto',
  type: 'document',
  fields: [
    defineField({
      name: 'isActive',
      title: 'Visible en catálogo público',
      description:
        'Desactiva este interruptor para ocultar temporalmente el producto sin borrarlo.',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'code',
      title: 'Código interno',
      description:
        'Código único del producto. Puedes modificarlo siempre y cuando el nuevo código no pertenezca ya a otro producto.',
      type: 'string',
      validation: (Rule) =>
        Rule.required()
          .error('El código interno es obligatorio.')
          .custom(async (value, context) => {
            if (typeof value !== 'string' || value.trim().length === 0) {
              return 'El código interno no puede estar vacío.';
            }

            const normalizedCode = value.trim().toLowerCase();
            const rawId = context.document?._id ?? '';
            const publishedId = rawId.replace(/^drafts\./, '');
            const draftId = publishedId ? `drafts.${publishedId}` : '';

            const client = context.getClient({ apiVersion: API_VERSION });
            const duplicateQuery = `count(*[
              _type == "product" &&
              !(_id in [$publishedId, $draftId]) &&
              (
                lower(code) == $normalizedCode ||
                $normalizedCode in variants[].code
              )
            ])`;

            const duplicateCount = await client.fetch<number>(duplicateQuery, {
              publishedId,
              draftId,
              normalizedCode,
            });

            if (duplicateCount > 0) {
              return `El código "${value.trim()}" ya existe en otro producto. Ingresa un código inexistente.`;
            }

            return true;
          }),
    }),
    defineField({
      name: 'previousCodes',
      title: 'Códigos anteriores (opcional)',
      description:
        'Si cambiaste el código del producto, puedes guardar aquí el código anterior para que clientes con cotizaciones previas aún lo encuentren.',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
      options: {
        layout: 'tags',
      },
    }),
    defineField({
      name: 'name',
      title: 'Nombre / Descripción del material',
      type: 'string',
      validation: (Rule) => Rule.required().error('El nombre del producto es obligatorio.'),
    }),
    defineField({
      name: 'slug',
      title: 'Identificador URL (Slug)',
      description:
        'Parte final de la URL (/materiales/[categoria]/[slug]). Es independiente del código interno para no romper enlaces al cambiar de código.',
      type: 'slug',
      options: {
        source: 'name',
        maxLength: 120,
        slugify: (input: string) => slugifyForSanity(input, 120),
      },
      validation: (Rule) =>
        Rule.required()
          .error('El slug del producto es obligatorio.')
          .custom((slugValue) => {
            const current = slugValue?.current;
            if (!current) return 'El slug del producto es obligatorio.';
            if (!VALID_SLUG_REGEX.test(current)) {
              return 'Usa solo minúsculas sin acentos, números y guiones simples (pulsa "Generar").';
            }
            return true;
          }),
    }),
    defineField({
      name: 'category',
      title: 'Categoría',
      type: 'reference',
      to: [{ type: 'category' }],
      validation: (Rule) => Rule.required().error('Selecciona una categoría para el producto.'),
    }),
    defineField({
      name: 'brand',
      title: 'Marca comercial (opcional)',
      description: 'Solo marcas comercializadas realmente (ej. Panel Rey).',
      type: 'string',
    }),
    defineField({
      name: 'weightKg',
      title: 'Peso unitario (kg — opcional)',
      description:
        'Peso en kilogramos (hasta 5 decimales para tornillería). Déjalo vacío si no aplica.',
      type: 'number',
      validation: (Rule) =>
        Rule.positive().precision(5).error('El peso debe ser un número mayor a 0.'),
    }),
    defineField({
      name: 'description',
      title: 'Descripción técnica y usos (opcional)',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'aliases',
      title: 'Seudónimos / Nombres coloquiales',
      description:
        'Palabras con las que los clientes buscan este material (ej. "cinta malla", "tabla roca verde"). Presiona Enter tras cada término.',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
      options: {
        layout: 'tags',
      },
    }),
    defineField({
      name: 'variants',
      title: 'Variantes (calibre, espesor, medida — opcional)',
      description:
        'Úsalo si deseas mostrar una tabla comparativa de medidas o calibres dentro de esta misma ficha.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'productVariant',
          title: 'Variante',
          fields: [
            defineField({
              name: 'label',
              title: 'Etiqueta / Presentación',
              type: 'string',
              validation: (Rule) =>
                Rule.required().error('La etiqueta de la variante es requerida.'),
            }),
            defineField({
              name: 'code',
              title: 'Código específico (opcional)',
              type: 'string',
            }),
            defineField({
              name: 'gauge',
              title: 'Calibre (opcional)',
              type: 'string',
            }),
            defineField({
              name: 'thickness',
              title: 'Espesor (opcional)',
              type: 'string',
            }),
            defineField({
              name: 'dimensions',
              title: 'Medidas (opcional)',
              type: 'string',
            }),
            defineField({
              name: 'weightKg',
              title: 'Peso en kg (opcional)',
              type: 'number',
              validation: (Rule) => Rule.positive().precision(3),
            }),
          ],
          preview: {
            select: {
              title: 'label',
              code: 'code',
              gauge: 'gauge',
            },
            prepare({ title, code, gauge }) {
              const parts = [code, gauge ? `Cal. ${gauge}` : undefined].filter(Boolean);
              return {
                title: title ?? 'Variante',
                subtitle: parts.join(' · '),
              };
            },
          },
        }),
      ],
    }),
    defineField({
      name: 'image',
      title: 'Fotografía del producto (opcional)',
      description: 'Si aún no tiene foto, el sitio mostrará un marcador técnico limpio.',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        defineField({
          name: 'alt',
          title: 'Texto alternativo (accesibilidad y SEO)',
          type: 'string',
        }),
      ],
    }),
    defineField({
      name: 'datasheet',
      title: 'Ficha técnica del fabricante (PDF — opcional)',
      description: 'Si no hay PDF cargado, el botón de descarga no se mostrará en la web.',
      type: 'file',
      options: {
        accept: 'application/pdf',
      },
    }),
    defineField({
      name: 'previousPaths',
      title: 'Rutas anteriores para redirección 301 (opcional)',
      description:
        'Si cambiaste este producto de categoría o slug, agrega aquí su ruta anterior (ej. /materiales/otros/cinta-malla) para no perder enlaces de Google ni WhatsApp.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'string',
          validation: (Rule) =>
            Rule.custom((path) => {
              if (!path) return true;
              if (!path.startsWith('/materiales/')) {
                return 'Toda ruta anterior debe comenzar con "/materiales/"';
              }
              return true;
            }),
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title: 'name',
      code: 'code',
      categoryName: 'category.name',
      isActive: 'isActive',
      media: 'image',
    },
    prepare({ title, code, categoryName, isActive, media }) {
      const statusPrefix = isActive === false ? '[OCULTO] ' : '';
      return {
        title: `${statusPrefix}${title ?? 'Sin nombre'}`,
        subtitle: [code, categoryName].filter(Boolean).join(' · '),
        media,
      };
    },
  },
  orderings: [
    {
      title: 'Código interno (A-Z)',
      name: 'codeAsc',
      by: [{ field: 'code', direction: 'asc' }],
    },
    {
      title: 'Código interno (Z-A)',
      name: 'codeDesc',
      by: [{ field: 'code', direction: 'desc' }],
    },
    {
      title: 'Nombre (A-Z)',
      name: 'nameAsc',
      by: [{ field: 'name', direction: 'asc' }],
    },
    {
      title: 'Nombre (Z-A)',
      name: 'nameDesc',
      by: [{ field: 'name', direction: 'desc' }],
    },
  ],
});
