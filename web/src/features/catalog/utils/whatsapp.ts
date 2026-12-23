import { companyConfig } from '../../../config/company';

const DEFAULT_GENERAL_MESSAGE =
  'Hola, me gustaría solicitar una cotización de materiales para construcción ligera.';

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
export function buildWhatsAppUrl(message: string = DEFAULT_GENERAL_MESSAGE): string {
  const digitsOnlyPhone = companyConfig.contact.whatsappMainE164.replace(/\D/g, '');
  const cleanText = sanitizeMessageText(message) || DEFAULT_GENERAL_MESSAGE;
  return `https://wa.me/${digitsOnlyPhone}?text=${encodeURIComponent(cleanText)}`;
}

export function buildProductQuoteWhatsAppUrl(params: { code: string; name: string }): string {
  const cleanCode = sanitizeMessageText(params.code);
  const cleanName = sanitizeMessageText(params.name);
  const message = `Hola, me interesa cotizar el material: ${cleanName} (Código: ${cleanCode}).`;
  return buildWhatsAppUrl(message);
}

export function buildShippingQuoteWhatsAppUrl(destinationState?: string): string {
  const cleanState = destinationState ? sanitizeMessageText(destinationState) : '';
  const message = cleanState
    ? `Hola, me gustaría cotizar materiales con envío a ${cleanState}.`
    : 'Hola, me gustaría cotizar materiales con envío en la Península de Yucatán.';
  return buildWhatsAppUrl(message);
}
