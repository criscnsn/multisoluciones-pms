import { createHash } from 'node:crypto';
import { parse } from 'csv-parse/sync';
import { z } from 'zod';

const FORBIDDEN_HEADER_PATTERN =
  /(PRECIO|SAT|IVA|NETO|CLIENTE|RFC|SUBDISTRIBUIDOR|MAYOREO|TELEFONO|CORREO)/i;

export const VALID_SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const VALID_CATEGORY_ID_REGEX = /^category-[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const VALID_PRODUCT_ID_REGEX = /^product-[a-f0-9]{16}$/;

export class CsvMigrationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'CsvMigrationError';
  }
}

export const SanitySlugSchema = z
  .object({
    _type: z.literal('slug'),
    current: z.string().max(120).regex(VALID_SLUG_REGEX),
  })
  .strict();

export const SanityCategoryDocSchema = z
  .object({
    _id: z.string().max(128).regex(VALID_CATEGORY_ID_REGEX),
    _type: z.literal('category'),
    name: z.string().min(1),
    slug: SanitySlugSchema,
    order: z.number().int().nonnegative(),
    isActive: z.literal(true),
  })
  .strict();

export type SanityCategoryDoc = z.infer<typeof SanityCategoryDocSchema>;

export const SanityProductDocSchema = z
  .object({
    _id: z.string().max(128).regex(VALID_PRODUCT_ID_REGEX),
    _type: z.literal('product'),
    code: z.string().min(1),
    previousCodes: z.array(z.string()).default([]),
    name: z.string().min(1),
    slug: SanitySlugSchema,
    category: z
      .object({
        _type: z.literal('reference'),
        _ref: z.string().max(128).regex(VALID_CATEGORY_ID_REGEX),
      })
      .strict(),
    isActive: z.literal(true),
    weightKg: z.number().positive().optional(),
    aliases: z.array(z.string()).default([]),
    variants: z.array(z.never()).default([]),
    previousPaths: z.array(z.string()).default([]),
  })
  .strict();

export type SanityProductDoc = z.infer<typeof SanityProductDocSchema>;

export interface MigrationSummary {
  totalRowsRead: number;
  categoriesCount: number;
  productsCount: number;
  skippedBlankRows: number;
  skippedMissingDescriptionCount: number;
  skippedMissingDescriptionRows: number[];
}

export interface MigrationResult {
  categories: SanityCategoryDoc[];
  products: SanityProductDoc[];
  ndjson: string;
  summary: MigrationSummary;
}

/**
 * Normaliza nombres de categorías y productos a slugs URL-safe estrictos:
 * - Convierte explícitamente ñ/Ñ en n y elimina marcas diacríticas (NFD).
 * - Elimina comillas dobles ("), apóstrofes ('), paréntesis, puntos, diagonales
 *   y cualquier carácter fuera de [a-z0-9], colapsándolos en guiones simples (-).
 * - Sin guiones duplicados ni al inicio o final.
 */
export function slugify(input: string, maxLength = 120): string {
  const normalized = input
    .replace(/[ñÑ]/g, 'n')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '');

  if (normalized.length <= maxLength) {
    return normalized;
  }

  return normalized.slice(0, maxLength).replace(/-+$/g, '');
}

function normalizeHeaderToken(cell: string): string {
  return cell
    .trim()
    .replace(/[ñÑ]/g, 'N')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
    .replace(/\s+/g, '_');
}

function collapseSpaces(value: string): string {
  return value.replace(/\s+/g, ' ').trim();
}

function buildDecoupledProductId(code: string, categorySlug: string): string {
  const digest = createHash('sha256')
    .update(`${code.toUpperCase()}::${categorySlug}`)
    .digest('hex')
    .slice(0, 16);
  return `product-${digest}`;
}

interface HeaderIndices {
  headerRowIndex: number;
  codeIdx: number;
  descIdx: number;
  weightIdx: number;
}

function detectHeaderIndices(rows: string[][]): HeaderIndices {
  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    if (!row) continue;

    const hasAnyContent = row.some((cell) => cell.trim().length > 0);
    if (!hasAnyContent) continue;

    let codeIdx = -1;
    let descIdx = -1;
    let weightIdx = -1;

    for (let col = 0; col < row.length; col++) {
      const rawCell = row[col] ?? '';
      const token = normalizeHeaderToken(rawCell);

      if (token === '') continue;

      if (FORBIDDEN_HEADER_PATTERN.test(token)) {
        throw new CsvMigrationError(
          `Columna sensible prohibida detectada en encabezado ("${rawCell.trim()}"). El CSV debe estar depurado sin precios, clave SAT ni clientes.`,
        );
      }

      if (token === 'CODIGO') {
        codeIdx = col;
      } else if (token === 'DESCRIPCION' || token === 'PRODUCTO') {
        descIdx = col;
      } else if (token === 'PESO') {
        weightIdx = col;
      } else {
        throw new CsvMigrationError(
          `Columna desconocida en encabezado ("${rawCell.trim()}"). Solo se permiten CODIGO, DESCRIPCION y PESO.`,
        );
      }
    }

    if (codeIdx === -1 || descIdx === -1 || weightIdx === -1) {
      throw new CsvMigrationError(
        'Encabezado inválido: deben existir las columnas CODIGO, DESCRIPCION y PESO.',
      );
    }

    return { headerRowIndex: i, codeIdx, descIdx, weightIdx };
  }

  throw new CsvMigrationError('El archivo CSV está vacío.');
}

function parseOptionalWeightKg(rawWeight: string, rowNumber: number): number | undefined {
  const cleaned = rawWeight.trim();
  if (cleaned === '' || cleaned === '-') {
    return undefined;
  }

  if (!/^\d+(?:\.\d+)?$/.test(cleaned)) {
    throw new CsvMigrationError(
      `Fila ${rowNumber}: El peso "${cleaned}" no es un número válido en kilogramos.`,
    );
  }

  const numeric = Number(cleaned);
  if (!Number.isFinite(numeric) || numeric < 0) {
    throw new CsvMigrationError(`Fila ${rowNumber}: El peso "${cleaned}" es inválido.`);
  }

  if (numeric === 0) {
    return undefined;
  }

  // Soporta hasta 5 decimales para tornillería ligera (ej. 0.00135 kg = 1.35 g)
  return Number(numeric.toFixed(5));
}

export function migrateCsvContent(csvContent: string): MigrationResult {
  const rows = parse(csvContent, {
    bom: true,
    columns: false,
    relax_column_count: true,
    relax_quotes: true,
    skip_empty_lines: false,
  }) as string[][];

  const { headerRowIndex, codeIdx, descIdx, weightIdx } = detectHeaderIndices(rows);

  const categoriesBySlug = new Map<string, SanityCategoryDoc>();
  const products: SanityProductDoc[] = [];
  const seenCodes = new Map<string, number>();
  const usedProductSlugs = new Set<string>();

  let activeCategory: SanityCategoryDoc | null = null;
  let skippedBlankRows = 0;
  const skippedMissingDescriptionRows: number[] = [];

  for (let i = headerRowIndex + 1; i < rows.length; i++) {
    const row = rows[i];
    const rowNumber = i + 1;
    if (!row) continue;

    const rawCode = collapseSpaces(row[codeIdx] ?? '');
    const rawDesc = collapseSpaces(row[descIdx] ?? '');
    const rawWeight = collapseSpaces(row[weightIdx] ?? '');

    // 1. Fila completamente vacía
    if (rawCode === '' && rawDesc === '' && rawWeight === '') {
      skippedBlankRows++;
      continue;
    }

    // 2. Regla 1: texto en descripción/producto sin código ni peso => Categoría divisora
    if (rawDesc !== '' && rawCode === '' && rawWeight === '') {
      const categorySlug = slugify(rawDesc, 96);
      if (!categorySlug) {
        skippedBlankRows++;
        continue;
      }

      let categoryDoc = categoriesBySlug.get(categorySlug);
      if (!categoryDoc) {
        categoryDoc = SanityCategoryDocSchema.parse({
          _id: `category-${categorySlug}`,
          _type: 'category',
          name: rawDesc,
          slug: { _type: 'slug', current: categorySlug },
          order: categoriesBySlug.size,
          isActive: true,
        });
        categoriesBySlug.set(categorySlug, categoryDoc);
      }
      activeCategory = categoryDoc;
      continue;
    }

    // 3. Regla 2: código (o peso) sin descripción => No se agrega
    if (rawDesc === '') {
      skippedMissingDescriptionRows.push(rowNumber);
      continue;
    }

    // 4. Caso anómalo: descripción y peso presentes, pero sin código
    if (rawCode === '' && rawWeight !== '') {
      throw new CsvMigrationError(
        `Fila ${rowNumber}: El registro tiene descripción y peso pero carece de CODIGO.`,
      );
    }

    // 5. Fila de producto válida
    if (!activeCategory) {
      throw new CsvMigrationError(
        `Fila ${rowNumber}: Se encontró un producto antes de cualquier fila divisora de categoría.`,
      );
    }

    const normalizedCodeKey = rawCode.toUpperCase();
    const previousRow = seenCodes.get(normalizedCodeKey);
    if (previousRow !== undefined) {
      throw new CsvMigrationError(
        `Fila ${rowNumber}: Código de producto duplicado "${rawCode}" (ya registrado en la fila ${previousRow}).`,
      );
    }
    seenCodes.set(normalizedCodeKey, rowNumber);

    const weightKg = parseOptionalWeightKg(rawWeight, rowNumber);

    const baseSlug = slugify(rawDesc, 110) || slugify(rawCode, 110);
    if (!baseSlug) {
      throw new CsvMigrationError(
        `Fila ${rowNumber}: No fue posible generar un slug ASCII válido para "${rawCode}".`,
      );
    }

    let finalSlug = baseSlug;
    if (usedProductSlugs.has(finalSlug)) {
      const codeSuffix = slugify(rawCode, 16);
      finalSlug = codeSuffix ? `${baseSlug}-${codeSuffix}` : `${baseSlug}-${rowNumber}`;
    }
    let counter = 2;
    while (usedProductSlugs.has(finalSlug)) {
      finalSlug = `${baseSlug}-${counter}`;
      counter++;
    }
    usedProductSlugs.add(finalSlug);

    const rawProductDoc = {
      _id: buildDecoupledProductId(rawCode, activeCategory.slug.current),
      _type: 'product' as const,
      code: rawCode,
      previousCodes: [],
      name: rawDesc,
      slug: { _type: 'slug' as const, current: finalSlug },
      category: {
        _type: 'reference' as const,
        _ref: activeCategory._id,
      },
      isActive: true as const,
      ...(weightKg !== undefined ? { weightKg } : {}),
      aliases: [],
      variants: [],
      previousPaths: [],
    };

    const validatedProduct = SanityProductDocSchema.parse(rawProductDoc);
    products.push(validatedProduct);
  }

  const categories = Array.from(categoriesBySlug.values());
  const allDocs: Array<SanityCategoryDoc | SanityProductDoc> = [...categories, ...products];
  const ndjson =
    allDocs.map((doc) => JSON.stringify(doc)).join('\n') + (allDocs.length ? '\n' : '');

  return {
    categories,
    products,
    ndjson,
    summary: {
      totalRowsRead: Math.max(0, rows.length - (headerRowIndex + 1)),
      categoriesCount: categories.length,
      productsCount: products.length,
      skippedBlankRows,
      skippedMissingDescriptionCount: skippedMissingDescriptionRows.length,
      skippedMissingDescriptionRows,
    },
  };
}
