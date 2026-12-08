import { z } from 'zod';

export const createSubjectValidation = z.object({
  body: z.object({
    semesterId: z.string().min(1),
    code: z.string().trim().min(1),
    name: z.string().trim().min(1),
    englishName: z.string().trim().min(1),
    slug: z
      .string()
      .trim()
      .toLowerCase()
      .regex(/^[a-z0-9-]+$/),
    teacher: z.string().trim().optional(),
    theoryCredits: z.number().min(0).optional().default(0),
    practicalCredits: z.number().min(0).optional().default(0),
    description: z.string().trim().optional(),
    hasContent: z.boolean().optional().default(false),
    order: z.number().int().optional().default(1),
  }),
});

export const updateSubjectValidation = z.object({
  params: z.object({ id: z.string().min(1) }),
  body: z.object({
    semesterId: z.string().min(1).optional(),
    code: z.string().trim().min(1).optional(),
    name: z.string().trim().min(1).optional(),
    englishName: z.string().trim().min(1).optional(),
    slug: z
      .string()
      .trim()
      .toLowerCase()
      .regex(/^[a-z0-9-]+$/)
      .optional(),
    teacher: z.string().trim().optional(),
    theoryCredits: z.number().min(0).optional(),
    practicalCredits: z.number().min(0).optional(),
    description: z.string().trim().optional(),
    hasContent: z.boolean().optional(),
    order: z.number().int().optional(),
  }),
});
