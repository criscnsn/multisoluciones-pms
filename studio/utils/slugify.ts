export const VALID_SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * Normalizador de slugs compartido para Sanity Studio (botón "Generate" / "Generar"):
 * - Convierte explícitamente ñ/Ñ en n y elimina marcas diacríticas (NFD).
 * - Elimina comillas dobles ("), apóstrofes ('), paréntesis, puntos, diagonales
 *   y cualquier carácter fuera de [a-z0-9], reemplazándolos por guiones simples (-).
 * - Sin guiones duplicados ni al inicio o final.
 */
export function slugifyForSanity(input: string, maxLength = 120): string {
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
