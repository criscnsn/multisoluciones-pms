export const companyConfig = {
  name: 'Multisoluciones Plafones y Muros del Sur',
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
  coverageAreas: ['Yucatán', 'Campeche', 'Quintana Roo', 'Tabasco'] as const,
  brands: ['Panel Rey'] as const,
  contact: {
    // Se actualizará desde Configuración del Sitio / datos finales de la empresa
    whatsappMainE164: '529990000000',
    phoneDisplay: '(999) 000-0000',
    billingEmail: 'facturacion@multisolucionesplafonesymurosdelsur.com',
  },
  siteUrl: import.meta.env.PUBLIC_SITE_URL || 'https://multisolucionesplafonesymurosdelsur.com',
} as const;
