import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  CsvMigrationError,
  migrateCsvContent,
  slugify,
  VALID_CATEGORY_ID_REGEX,
  VALID_PRODUCT_ID_REGEX,
  VALID_SLUG_REGEX,
} from '../lib/csv-migrator.js';
import { slugifyForSanity } from '../../studio/utils/slugify.js';

const FIXTURE_PATH = resolve(process.cwd(), 'scripts/fixtures/productos_mock.csv');
const SANITY_ASCII_ID_REGEX = /^[a-zA-Z0-9_-]+$/;

describe('Migración de catálogo CSV -> Sanity NDJSON', () => {
  it('procesa correctamente productos_mock.csv con encabezado ",CODIGO ,DESCRIPCION ,PESO"', () => {
    const csv = readFileSync(FIXTURE_PATH, 'utf-8');
    const result = migrateCsvContent(csv);

    expect(result.categories).toHaveLength(2);
    expect(result.categories.map((c) => c.slug.current)).toEqual([
      'paneles',
      'perfiles-galvanizados',
    ]);

    expect(result.products).toHaveLength(5);
    expect(result.summary.skippedMissingDescriptionCount).toBe(1);
    expect(result.summary.skippedMissingDescriptionRows).toEqual([5]);

    const firstPanel = result.products[0];
    expect(firstPanel?.code).toBe('MOCK-PAN-01');
    expect(firstPanel?.slug.current).toBe('panel-de-yeso-estandar-1-2-1-22-x-2-44-m');
    expect(firstPanel?.weightKg).toBe(24.5);
    expect(firstPanel?.category._ref).toBe('category-paneles');
    expect(firstPanel?._id).toMatch(VALID_PRODUCT_ID_REGEX);
    expect(firstPanel?._id).not.toContain('MOCK-PAN-01');

    const emptyWeightProduct = result.products.find((p) => p.code === 'MOCK-PER-02');
    expect(emptyWeightProduct).toBeDefined();
    expect(emptyWeightProduct?.weightKg).toBeUndefined();
    expect('weightKg' in (emptyWeightProduct ?? {})).toBe(false);

    const zeroWeightProduct = result.products.find((p) => p.code === 'MOCK-ACC-01');
    expect(zeroWeightProduct?.weightKg).toBeUndefined();
  });

  it('normaliza acentos, ñ/Ñ, comillas, apóstrofes, paréntesis, puntos y diagonales en slugify y Sanity Studio', () => {
    const cases: Array<[string, string]> = [
      ['Tornillería', 'tornilleria'],
      ['Martillo de Uña Recta 16 oz', 'martillo-de-una-recta-16-oz'],
      ['CAÑO Y NIÑO DE ALBAÑILERÍA', 'cano-y-nino-de-albanileria'],
      ['Tablaroca UltraLight 1/2" 4 x 8', 'tablaroca-ultralight-1-2-4-x-8'],
      ['Reborde Metálico "J"', 'reborde-metalico-j'],
      ['Tabla de Pino Aserrado 1" x 12" x 8.5\'', 'tabla-de-pino-aserrado-1-x-12-x-8-5'],
      [
        'Plafón Texturizado Ibiza / Toledo 0.61 x 1.22 m (Caja 10 pz)',
        'plafon-texturizado-ibiza-toledo-0-61-x-1-22-m-caja-10-pz',
      ],
      ['"Ángulo" Metálico -- Diseño 1/2" & 5/8" ---', 'angulo-metalico-diseno-1-2-5-8'],
    ];

    for (const [raw, expected] of cases) {
      const migratedSlug = slugify(raw);
      const studioSlug = slugifyForSanity(raw);

      expect(migratedSlug).toBe(expected);
      expect(studioSlug).toBe(expected);
      expect(migratedSlug).toMatch(VALID_SLUG_REGEX);
    }
  });

  it('parsea filas CSV reales con acentos, ñ, pulgadas escapadas ("") y pesos de 5 decimales', () => {
    const escapedInchesCsv = [
      ',CODIGO,DESCRIPCION,PESO',
      ',,Tornillería,',
      ',TST-01,"Tornillo Tek Plano 8 x 1/2"" Punta de Broca (TXP)",0.00135',
      ',TST-02,Martillo de Uña Recta 16 oz,',
      ',,Canales y Suspensión,',
      ',TST-03,"Tablaroca UltraLight 1/2"" 4 x 8",',
      ',TST-04,"Reborde Metálico ""J"" 12.7 mm x 3.05 m",0.554',
      ',TST-05,"Tabla de Pino Aserrado 1"" x 12"" x 8.5\'",',
    ].join('\r\n');

    const result = migrateCsvContent(escapedInchesCsv);

    expect(result.categories.map((c) => c.slug.current)).toEqual([
      'tornilleria',
      'canales-y-suspension',
    ]);
    for (const cat of result.categories) {
      expect(cat.slug.current).toMatch(VALID_SLUG_REGEX);
      expect(cat._id).toMatch(VALID_CATEGORY_ID_REGEX);
      expect(cat._id).toMatch(SANITY_ASCII_ID_REGEX);
    }

    expect(result.products).toHaveLength(5);
    expect(result.products.map((p) => p.slug.current)).toEqual([
      'tornillo-tek-plano-8-x-1-2-punta-de-broca-txp',
      'martillo-de-una-recta-16-oz',
      'tablaroca-ultralight-1-2-4-x-8',
      'reborde-metalico-j-12-7-mm-x-3-05-m',
      'tabla-de-pino-aserrado-1-x-12-x-8-5',
    ]);

    expect(result.products[0]?.weightKg).toBe(0.00135);
    expect(result.products[3]?.name).toBe('Reborde Metálico "J" 12.7 mm x 3.05 m');

    for (const prod of result.products) {
      expect(prod.slug.current).toMatch(VALID_SLUG_REGEX);
      expect(prod._id).toMatch(VALID_PRODUCT_ID_REGEX);
      expect(prod._id).toMatch(SANITY_ASCII_ID_REGEX);
    }
  });

  it('genera NDJSON limpio sin ningún campo de precio ni clave SAT', () => {
    const csv = readFileSync(FIXTURE_PATH, 'utf-8');
    const { ndjson } = migrateCsvContent(csv);

    const lines = ndjson.trim().split('\n');
    expect(lines).toHaveLength(7);

    for (const line of lines) {
      const parsed = JSON.parse(line) as Record<string, unknown>;
      expect(parsed).not.toHaveProperty('precio_publico');
      expect(parsed).not.toHaveProperty('precio_mayoreo');
      expect(parsed).not.toHaveProperty('precio_sub');
      expect(parsed).not.toHaveProperty('iva');
      expect(parsed).not.toHaveProperty('precio_neto_2');
      expect(parsed).not.toHaveProperty('clave_sat');
    }
  });

  it('bloquea inmediatamente archivos CSV que incluyan columnas de precios o SAT', () => {
    const unsafeCsv = [
      ',CODIGO ,DESCRIPCION ,PESO,PRECIO PUBLICO',
      ',,PANELES,,',
      ',P-01,PANEL ESTANDAR,20.000,180.00',
    ].join('\n');

    expect(() => migrateCsvContent(unsafeCsv)).toThrow(CsvMigrationError);
    expect(() => migrateCsvContent(unsafeCsv)).toThrow(/Columna sensible prohibida/);
  });

  it('detecta códigos duplicados dentro del mismo CSV', () => {
    const duplicateCodeCsv = [
      ',CODIGO ,DESCRIPCION ,PESO',
      ',,PANELES,',
      ',pan-01,PANEL UNO,20.000',
      ',PAN-01,PANEL DOS,21.000',
    ].join('\n');

    expect(() => migrateCsvContent(duplicateCodeCsv)).toThrow(/Código de producto duplicado/);
  });

  it('desambigua slugs cuando dos productos distintos tienen exactamente la misma descripción', () => {
    const sameNameCsv = [
      ',CODIGO ,DESCRIPCION ,PESO',
      ',,TORNILLERIA,',
      ',TOR-01,"PIJA PUNTA FINA 1""",0.500',
      ',TOR-02,"PIJA PUNTA FINA 1""",0.500',
    ].join('\n');

    const result = migrateCsvContent(sameNameCsv);
    expect(result.products[0]?.slug.current).toBe('pija-punta-fina-1');
    expect(result.products[1]?.slug.current).toBe('pija-punta-fina-1-tor-02');
  });
});
