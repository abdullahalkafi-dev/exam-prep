import { z } from 'zod';

export const createPracticalValidation = z.object({
  body: z.object({
    subjectId: z.string().min(1),
    title: z.string().trim().optional(),
  }),
});

export const updatePracticalValidation = z.object({
  params: z.object({ id: z.string().min(1) }),
  body: z.object({
    title: z.string().trim().min(1),
  }),
});
