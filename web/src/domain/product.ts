import { z } from 'zod';

export const ProductVariantSchema = z
  .object({
    label: z.string().min(1),
    code: z.string().min(1).optional(),
    gauge: z.string().min(1).optional(),
    thickness: z.string().min(1).optional(),
    dimensions: z.string().min(1).optional(),
    weightKg: z.number().positive().optional(),
  })
  .strict();

export type ProductVariant = z.infer<typeof ProductVariantSchema>;

/**
 * Contrato de dominio de Producto agnóstico al CMS.
 * Regla de seguridad (RF-10): PROHIBIDO agregar campos de precios o clave SAT.
 */
export const ProductSchema = z
  .object({
    id: z.string().min(1),
    code: z.string().min(1),
    previousCodes: z.array(z.string().min(1)).default([]),
    name: z.string().min(1),
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    categorySlug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    categoryName: z.string().min(1),
    isActive: z.boolean().default(true),
    brand: z.string().min(1).optional(),
    description: z.string().optional(),
    weightKg: z.number().positive().optional(),
    aliases: z.array(z.string().min(1)).default([]),
    variants: z.array(ProductVariantSchema).default([]),
    imageUrl: z.string().url().optional(),
    imageAlt: z.string().optional(),
    datasheetUrl: z.string().url().optional(),
    previousPaths: z.array(z.string().startsWith('/materiales/')).default([]),
  })
  .strict();

export type Product = z.infer<typeof ProductSchema>;
