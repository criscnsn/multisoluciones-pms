export const companyConfig = {
  name: 'Multisoluciones Plafones y Muros del Sur',
  // TODO: Reemplazar con razón social o nombre fiscal exacto del titular al confirmarlo con el dueño
  fiscalName: 'Multisoluciones Plafones y Muros del Sur',
  shortName: 'MPMS',
  legalLocation: 'Mérida, Yucatán, México',
  address: {
    street: 'C. 86 entre Calle 171-B',
    neighborhood: 'Emiliano Zapata Sur III',
    postalCode: '97297',
    city: 'Mérida',
    state: 'Yucatán',
    country: 'MX',
    full: 'C. 86 entre Calle 171-B, Emiliano Zapata Sur III, 97297 Mérida, Yucatán, México',
  },
  businessHours: 'Lunes a viernes 8:30 a.m. a 5:30 p.m. · Sábados 8:30 a.m. a 1:30 p.m.',
  businessHoursCompact: 'Lun-Vie 8:30-5:30 · Sáb 8:30-1:30',
  businessHoursLines: [
    'Lunes a viernes: 8:30 a.m. a 5:30 p.m.',
    'Sábados: 8:30 a.m. a 1:30 p.m.',
  ] as const,
  coverageAreas: ['Yucatán', 'Campeche', 'Quintana Roo', 'Tabasco'] as const,
  shippingQuickDestinations: ['Yucatán', 'Campeche', 'Cancún', 'Tabasco'] as const,
  brands: ['Panel Rey'] as const,
  contact: {
    whatsappMainE164: '529995706673',
    phoneDisplay: '+52 999 570 6673',
    phoneHref: 'tel:+529995706673',
    billingEmail: undefined as string | undefined,
  },
  links: {
    googleMaps: 'https://maps.app.goo.gl/jPmFYBPhdKV1Sm5S8',
    googleMapsEmbed:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3727.08!2d-89.6515123!3d20.906985!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8f567301d39b88cd%3A0x3c3ad851a9cddf93!2sMultisoluciones%20plafones%20y%20muros%20del%20sur!5e0!3m2!1ses-419!2smx',
    facebook: 'https://www.facebook.com/profile.php?id=61577034616025',
  },
  siteUrl: import.meta.env.PUBLIC_SITE_URL || 'https://multisolucionesplafonesymurosdelsur.com',
} as const;
