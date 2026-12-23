import { z } from 'zod';

export const CategorySchema = z
  .object({
    id: z.string().min(1),
    name: z.string().min(1),
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    description: z.string().optional(),
    order: z.number().int().nonnegative().optional(),
    isActive: z.boolean().default(true),
  })
  .strict();

export type Category = z.infer<typeof CategorySchema>;
