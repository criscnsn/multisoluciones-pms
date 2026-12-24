import { companyConfig } from '../../../config/company';

export type ShippingDestination = (typeof companyConfig.shippingQuickDestinations)[number];

export const WHATSAPP_MESSAGES = {
  generalQuote: 'Hola, me gustaría solicitar una cotización de materiales.',
  shippingDefault: 'Hola, me gustaría cotizar materiales con envío en la Península de Yucatán.',
  installationProject:
    'Hola, me gustaría cotizar materiales e instalación para un proyecto de construcción ligera.',
  branchPickup: 'Hola, quisiera confirmar disponibilidad de material para ir a recoger a sucursal.',
} as const;

const SHIPPING_DESTINATION_MESSAGES: Record<ShippingDestination, string> = {
  Yucatán: 'Hola, me gustaría cotizar un envío de materiales dentro de Yucatán.',
  Campeche: 'Hola, me gustaría cotizar un envío de materiales hacia Campeche.',
  Cancún: 'Hola, me gustaría cotizar un envío de materiales hacia Cancún / Quintana Roo.',
  Tabasco: 'Hola, me gustaría cotizar un envío de materiales hacia Tabasco.',
};

function sanitizeMessageText(raw: string): string {
  // Elimina caracteres de control Unicode (conservando saltos de línea \n) y recorta extremos
  return Array.from(raw)
    .filter((ch) => {
      const code = ch.charCodeAt(0);
      return code === 10 || (code >= 32 && code !== 127);
    })
    .join('')
    .trim();
}

/**
 * Construye un enlace seguro hacia el único número principal de WhatsApp de cotizaciones.
 * Todos los parámetros se codifican estrictamente con encodeURIComponent (RNF-10).
 */
export function buildWhatsAppUrl(message: string = WHATSAPP_MESSAGES.generalQuote): string {
  const digitsOnlyPhone = companyConfig.contact.whatsappMainE164.replace(/\D/g, '');
  const cleanText = sanitizeMessageText(message) || WHATSAPP_MESSAGES.generalQuote;
  return `https://wa.me/${digitsOnlyPhone}?text=${encodeURIComponent(cleanText)}`;
}

export function buildGeneralQuoteWhatsAppUrl(): string {
  return buildWhatsAppUrl(WHATSAPP_MESSAGES.generalQuote);
}

export function buildProductQuoteWhatsAppUrl(params: { code: string; name: string }): string {
  const cleanCode = sanitizeMessageText(params.code);
  const cleanName = sanitizeMessageText(params.name);
  const message = `Hola, me interesa cotizar el material: ${cleanName} (Código: ${cleanCode}).`;
  return buildWhatsAppUrl(message);
}

export function buildShippingQuoteWhatsAppUrl(destination?: string): string {
  const cleanDestination = destination ? sanitizeMessageText(destination) : '';
  if (!cleanDestination) {
    return buildWhatsAppUrl(WHATSAPP_MESSAGES.shippingDefault);
  }

  if (cleanDestination in SHIPPING_DESTINATION_MESSAGES) {
    return buildWhatsAppUrl(SHIPPING_DESTINATION_MESSAGES[cleanDestination as ShippingDestination]);
  }

  return buildWhatsAppUrl(
    `Hola, me gustaría cotizar un envío de materiales hacia ${cleanDestination}.`,
  );
}

export function buildInstallationQuoteWhatsAppUrl(): string {
  return buildWhatsAppUrl(WHATSAPP_MESSAGES.installationProject);
}

export function buildBranchPickupWhatsAppUrl(): string {
  return buildWhatsAppUrl(WHATSAPP_MESSAGES.branchPickup);
}
