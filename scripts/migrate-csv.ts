import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CsvMigrationError, migrateCsvContent, slugify } from './lib/csv-migrator.js';

export { CsvMigrationError, migrateCsvContent, slugify };

interface CliOptions {
  inputPath: string;
  outputPath: string;
  dryRun: boolean;
}

function parseCliArgs(argv: string[]): CliOptions {
  let inputPath = 'idea/Productos_MPYMDS.csv';
  let outputPath = 'productos.ndjson';
  let dryRun = false;

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--input' && argv[i + 1]) {
      inputPath = argv[i + 1]!;
      i++;
    } else if (arg === '--output' && argv[i + 1]) {
      outputPath = argv[i + 1]!;
      i++;
    } else if (arg === '--dry-run') {
      dryRun = true;
    }
  }

  return { inputPath, outputPath, dryRun };
}

export function runCli(argv: string[] = process.argv.slice(2)): void {
  const { inputPath, outputPath, dryRun } = parseCliArgs(argv);
  const resolvedInput = resolve(process.cwd(), inputPath);
  const resolvedOutput = resolve(process.cwd(), outputPath);

  const csvContent = readFileSync(resolvedInput, 'utf-8');
  const result = migrateCsvContent(csvContent);

  console.info('=== Resumen de Migración CSV -> Sanity NDJSON ===');
  console.info(`Archivo origen:                 ${inputPath}`);
  console.info(`Filas procesadas (sin header):  ${result.summary.totalRowsRead}`);
  console.info(`Categorías detectadas:          ${result.summary.categoriesCount}`);
  console.info(`Productos válidos exportables:  ${result.summary.productsCount}`);
  console.info(`Filas vacías omitidas:          ${result.summary.skippedBlankRows}`);
  console.info(
    `Códigos sin descripción omit.:  ${result.summary.skippedMissingDescriptionCount}${
      result.summary.skippedMissingDescriptionRows.length > 0
        ? ` (filas: ${result.summary.skippedMissingDescriptionRows.join(', ')})`
        : ''
    }`,
  );

  if (dryRun) {
    console.info('Modo --dry-run activo: validación completada sin escribir archivo .ndjson.');
    return;
  }

  writeFileSync(resolvedOutput, result.ndjson, 'utf-8');
  console.info(`Archivo NDJSON generado en:     ${outputPath}`);
}

const isMainModule =
  process.argv[1] !== undefined && resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isMainModule) {
  try {
    runCli();
  } catch (error) {
    if (error instanceof CsvMigrationError) {
      console.error(`[Error de validación CSV]: ${error.message}`);
    } else if (error instanceof Error) {
      console.error(`[Error al procesar migración]: ${error.message}`);
    } else {
      console.error('[Error inesperado durante la migración CSV]');
    }
    process.exit(1);
  }
}
