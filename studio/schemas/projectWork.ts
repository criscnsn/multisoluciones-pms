import { defineArrayMember, defineField, defineType } from 'sanity';
import { slugifyForSanity, VALID_SLUG_REGEX } from '../utils/slugify';

export const projectWorkType = defineType({
  name: 'projectWork',
  title: 'Obra Realizada',
  type: 'document',
  fields: [
    defineField({
      name: 'isActive',
      title: 'Visible en el portafolio público',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'title',
      title: 'Título de la obra',
      type: 'string',
      validation: (Rule) => Rule.required().error('El título de la obra es obligatorio.'),
    }),
    defineField({
      name: 'slug',
      title: 'Identificador URL (Slug)',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
        slugify: (input: string) => slugifyForSanity(input, 96),
      },
      validation: (Rule) =>
        Rule.required()
          .error('El slug de la obra es obligatorio.')
          .custom((slugValue) => {
            const current = slugValue?.current;
            if (!current) return 'El slug de la obra es obligatorio.';
            if (!VALID_SLUG_REGEX.test(current)) {
              return 'Usa solo minúsculas sin acentos, números y guiones simples (pulsa "Generar").';
            }
            return true;
          }),
    }),
    defineField({
      name: 'year',
      title: 'Año de ejecución',
      type: 'number',
      initialValue: 2026,
      validation: (Rule) =>
        Rule.required().integer().min(2026).error('El año debe ser 2026 en adelante.'),
    }),
    defineField({
      name: 'workType',
      title: 'Tipo de solución',
      type: 'string',
      options: {
        list: [
          { title: 'Plafones', value: 'plafones' },
          { title: 'Muros divisorios', value: 'muros-divisorios' },
          { title: 'Diseño de interiores', value: 'diseno-interiores' },
          { title: 'Otro sistema ligero', value: 'otro' },
        ],
      },
      validation: (Rule) => Rule.required().error('Selecciona el tipo de trabajo.'),
    }),
    defineField({
      name: 'location',
      title: 'Ubicación / Zona (opcional)',
      description: 'Ejemplo: Mérida, Yucatán',
      type: 'string',
    }),
    defineField({
      name: 'description',
      title: 'Descripción del proyecto',
      type: 'text',
      rows: 4,
      validation: (Rule) => Rule.required().error('Agrega una breve descripción de la obra.'),
    }),
    defineField({
      name: 'startDate',
      title: 'Fecha de inicio (opcional)',
      type: 'date',
    }),
    defineField({
      name: 'endDate',
      title: 'Fecha de conclusión (opcional)',
      type: 'date',
    }),
    defineField({
      name: 'gallery',
      title: 'Galería fotográfica',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'image',
          options: { hotspot: true },
          fields: [
            defineField({
              name: 'alt',
              title: 'Descripción de la imagen',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'caption',
              title: 'Pie de foto (opcional)',
              type: 'string',
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'blueprints',
      title: 'Planos o esquemas técnicos (opcional)',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'file',
          options: { accept: 'image/*,application/pdf' },
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title: 'title',
      year: 'year',
      workType: 'workType',
      media: 'gallery.0',
    },
    prepare({ title, year, workType, media }) {
      return {
        title: title ?? 'Obra sin título',
        subtitle: [year, workType].filter(Boolean).join(' · '),
        media,
      };
    },
  },
});
