import { defineArrayMember, defineField, defineType } from 'sanity';

export const siteSettingsType = defineType({
  name: 'siteSettings',
  title: 'Configuración del Sitio',
  type: 'document',
  fields: [
    defineField({
      name: 'companyName',
      title: 'Nombre comercial',
      type: 'string',
      initialValue: 'Multisoluciones Plafones y Muros del Sur',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'address',
      title: 'Dirección de la sucursal',
      type: 'text',
      rows: 2,
      initialValue:
        'C. 86 entre Calle 171-B, Emiliano Zapata Sur III, 97297 Mérida, Yucatán, México',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'whatsappNumber',
      title: 'Número principal de WhatsApp (formato internacional sin +)',
      description: 'Único número de cotizaciones en la web pública. Ejemplo: 529991234567',
      type: 'string',
      validation: (Rule) =>
        Rule.required()
          .regex(/^[0-9]{10,15}$/, { name: 'digits' })
          .error('Ingresa únicamente dígitos con lada de país (ej. 529991234567).'),
    }),
    defineField({
      name: 'phoneDisplay',
      title: 'Teléfono visible para llamadas',
      description: 'Ejemplo: (999) 123-4567',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'billingEmail',
      title: 'Correo para recepción de datos de facturación',
      type: 'string',
      validation: (Rule) => Rule.required().email(),
    }),
    defineField({
      name: 'businessHours',
      title: 'Horarios de atención',
      type: 'text',
      rows: 2,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'coverageAreas',
      title: 'Cobertura de envíos',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
      initialValue: ['Yucatán', 'Campeche', 'Quintana Roo', 'Tabasco'],
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: 'brands',
      title: 'Marcas comercializadas',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
      initialValue: ['Panel Rey'],
    }),
    defineField({
      name: 'portfolioPdf',
      title: 'Portafolio completo de obras en PDF (opcional)',
      type: 'file',
      options: {
        accept: 'application/pdf',
      },
    }),
    defineField({
      name: 'googleMapsUrl',
      title: 'Enlace directo a Google Maps (opcional)',
      type: 'url',
    }),
    defineField({
      name: 'wazeUrl',
      title: 'Enlace directo a Waze (opcional)',
      type: 'url',
    }),
    defineField({
      name: 'facebookUrl',
      title: 'Enlace a página de Facebook (opcional)',
      type: 'url',
    }),
  ],
  preview: {
    prepare() {
      return {
        title: 'Configuración Global del Sitio',
      };
    },
  },
});
