import { z } from 'zod';

export const createSemesterValidation = z.object({
  body: z.object({
    number: z.number().int().min(1).max(12),
    name: z.string().trim().min(1),
    englishName: z.string().trim().min(1),
    department: z.string().trim().min(1).default('CST'),
    slug: z
      .string()
      .trim()
      .toLowerCase()
      .regex(/^[a-z0-9-]+$/),
    isActive: z.boolean().optional().default(true),
    order: z.number().int().optional().default(1),
  }),
});

export const updateSemesterValidation = z.object({
  params: z.object({ id: z.string().min(1) }),
  body: z.object({
    number: z.number().int().min(1).max(12).optional(),
    name: z.string().trim().min(1).optional(),
    englishName: z.string().trim().min(1).optional(),
    department: z.string().trim().min(1).optional(),
    slug: z
      .string()
      .trim()
      .toLowerCase()
      .regex(/^[a-z0-9-]+$/)
      .optional(),
    isActive: z.boolean().optional(),
    order: z.number().int().optional(),
  }),
});
