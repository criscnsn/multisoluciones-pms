import { defineField, defineType } from 'sanity';
import { slugifyForSanity, VALID_SLUG_REGEX } from '../utils/slugify';

export const categoryType = defineType({
  name: 'category',
  title: 'Categoría',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Nombre de la categoría',
      type: 'string',
      validation: (Rule) => Rule.required().error('El nombre de la categoría es obligatorio.'),
    }),
    defineField({
      name: 'slug',
      title: 'Identificador URL (Slug)',
      description: 'Se usa en la ruta /materiales/[categoria]. Ejemplo: perfiles-galvanizados',
      type: 'slug',
      options: {
        source: 'name',
        maxLength: 96,
        slugify: (input: string) => slugifyForSanity(input, 96),
      },
      validation: (Rule) =>
        Rule.required()
          .error('El slug de la categoría es obligatorio.')
          .custom((slugValue) => {
            const current = slugValue?.current;
            if (!current) return 'El slug de la categoría es obligatorio.';
            if (!VALID_SLUG_REGEX.test(current)) {
              return 'Usa solo minúsculas sin acentos, números y guiones simples (pulsa "Generar").';
            }
            return true;
          }),
    }),
    defineField({
      name: 'description',
      title: 'Descripción breve (SEO)',
      description: 'Texto introductorio para la página dedicada de esta categoría.',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'order',
      title: 'Orden de aparición',
      type: 'number',
      initialValue: 0,
      validation: (Rule) => Rule.integer().min(0),
    }),
    defineField({
      name: 'isActive',
      title: 'Categoría visible',
      type: 'boolean',
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'slug.current',
      isActive: 'isActive',
    },
    prepare({ title, subtitle, isActive }) {
      return {
        title: title ?? 'Sin nombre',
        subtitle: `${isActive === false ? '[OCULTA] ' : ''}/materiales/${subtitle ?? ''}`,
      };
    },
  },
  orderings: [
    {
      title: 'Orden en catálogo',
      name: 'orderAsc',
      by: [
        { field: 'order', direction: 'asc' },
        { field: 'name', direction: 'asc' },
      ],
    },
    {
      title: 'Nombre (A-Z)',
      name: 'nameAsc',
      by: [{ field: 'name', direction: 'asc' }],
    },
  ],
});
