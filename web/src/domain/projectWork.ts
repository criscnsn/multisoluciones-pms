import { z } from 'zod';

export const WorkImageSchema = z
  .object({
    url: z.string().url(),
    alt: z.string().min(1),
    caption: z.string().optional(),
  })
  .strict();

export const ProjectWorkSchema = z
  .object({
    id: z.string().min(1),
    title: z.string().min(1),
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    year: z.number().int().min(2025),
    workType: z.enum(['plafones', 'muros-divisorios', 'diseno-interiores', 'otro']),
    location: z.string().optional(),
    description: z.string().min(1),
    startDate: z.string().optional(),
    endDate: z.string().optional(),
    gallery: z.array(WorkImageSchema).default([]),
    blueprintUrls: z.array(z.string().url()).default([]),
    isActive: z.boolean().default(true),
  })
  .strict();

export type ProjectWork = z.infer<typeof ProjectWorkSchema>;
