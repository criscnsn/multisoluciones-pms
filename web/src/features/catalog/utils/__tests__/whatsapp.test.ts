import { describe, expect, it } from 'vitest';
import { companyConfig } from '../../../../config/company';
import {
  buildBranchPickupWhatsAppUrl,
  buildGeneralQuoteWhatsAppUrl,
  buildInstallationQuoteWhatsAppUrl,
  buildProductQuoteWhatsAppUrl,
  buildShippingQuoteWhatsAppUrl,
  buildWhatsAppUrl,
} from '../whatsapp';

describe('Generador seguro y centralizado de enlaces de WhatsApp (RF-03 / RNF-10)', () => {
  it('usa exclusivamente el número único principal de cotizaciones configurado', () => {
    const url = buildGeneralQuoteWhatsAppUrl();
    expect(url.startsWith(`https://wa.me/${companyConfig.contact.whatsappMainE164}?text=`)).toBe(
      true,
    );
  });

  it('codifica acentos, ñ, pulgadas (") y fracciones sin romper la URL', () => {
    const url = buildProductQuoteWhatsAppUrl({
      code: 'M13',
      name: 'Reborde Metálico "J" 1/2" Diseño Albañilería',
    });

    const parsed = new URL(url);
    expect(parsed.origin).toBe('https://wa.me');
    expect(parsed.pathname).toBe(`/${companyConfig.contact.whatsappMainE164}`);
    expect(parsed.searchParams.get('text')).toBe(
      'Hola, me interesa cotizar el material: Reborde Metálico "J" 1/2" Diseño Albañilería (Código: M13).',
    );
  });

  it('neutraliza intentos de inyección de parámetros en la query string (&, ?, #)', () => {
    const maliciousInput = 'Tablaroca&phone=520000000000?admin=true#fragment';
    const url = buildProductQuoteWhatsAppUrl({
      code: 'P09',
      name: maliciousInput,
    });

    const parsed = new URL(url);
    expect(Array.from(parsed.searchParams.keys())).toEqual(['text']);
    expect(parsed.hash).toBe('');
    expect(parsed.searchParams.get('text')).toContain(maliciousInput);
  });

  it('elimina caracteres de control y aplica mensaje de respaldo si el texto viene vacío', () => {
    const urlEmpty = buildWhatsAppUrl('   \u0000\u0007   ');
    const parsed = new URL(urlEmpty);
    expect(parsed.searchParams.get('text')).toContain('solicitar una cotización');
  });

  it('construye mensajes personalizados para cada destino rápido (Yucatán, Campeche, Cancún, Tabasco)', () => {
    const yucatan = new URL(buildShippingQuoteWhatsAppUrl('Yucatán')).searchParams.get('text');
    const campeche = new URL(buildShippingQuoteWhatsAppUrl('Campeche')).searchParams.get('text');
    const cancun = new URL(buildShippingQuoteWhatsAppUrl('Cancún')).searchParams.get('text');
    const tabasco = new URL(buildShippingQuoteWhatsAppUrl('Tabasco')).searchParams.get('text');

    expect(yucatan).toContain('dentro de Yucatán');
    expect(campeche).toContain('hacia Campeche');
    expect(cancun).toContain('hacia Cancún / Quintana Roo');
    expect(tabasco).toContain('hacia Tabasco');
  });

  it('provee generadores centralizados para instalación y recolección en sucursal', () => {
    const installText = new URL(buildInstallationQuoteWhatsAppUrl()).searchParams.get('text');
    const pickupText = new URL(buildBranchPickupWhatsAppUrl()).searchParams.get('text');

    expect(installText).toContain('instalación');
    expect(pickupText).toContain('recoger a sucursal');
  });
});
