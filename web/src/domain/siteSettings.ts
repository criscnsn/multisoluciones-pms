import { z } from 'zod';

export const SiteSettingsSchema = z
  .object({
    companyName: z.string().min(1),
    address: z.string().min(1),
    whatsappNumber: z.string().min(10),
    phoneDisplay: z.string().min(7),
    billingEmail: z.string().email(),
    businessHours: z.string().min(1),
    coverageAreas: z.array(z.string().min(1)).min(1),
    brands: z.array(z.string().min(1)).default([]),
    portfolioPdfUrl: z.string().url().optional(),
    googleMapsUrl: z.string().url().optional(),
    wazeUrl: z.string().url().optional(),
    facebookUrl: z.string().url().optional(),
  })
  .strict();

export type SiteSettings = z.infer<typeof SiteSettingsSchema>;
