export const companyConfig = {
  name: 'Multisoluciones Plafones y Muros del Sur',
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
  brands: ['Panel Rey'] as const,
  contact: {
    whatsappMainE164: '529995706673',
    phoneDisplay: '+52 999 570 6673',
    phoneHref: 'tel:+529995706673',
    billingEmail: undefined as string | undefined,
  },
  links: {
    googleMaps: 'https://maps.app.goo.gl/RgtQ3y1rTNiFrdUn8',
    facebook: 'https://www.facebook.com/profile.php?id=61577034616025',
  },
  siteUrl: import.meta.env.PUBLIC_SITE_URL || 'https://multisolucionesplafonesymurosdelsur.com',
} as const;
