import { z } from 'zod';

export const createNoteValidation = z.object({
  body: z.object({
    semesterId: z.string().min(1),
    subjectId: z.string().min(1).nullable().optional(),
    title: z.string().trim().min(1),
    content: z.string().trim().min(1),
    isPinned: z.boolean().optional().default(false),
  }),
});

export const updateNoteValidation = z.object({
  params: z.object({ id: z.string().min(1) }),
  body: z.object({
    title: z.string().trim().min(1).optional(),
    content: z.string().trim().min(1).optional(),
    isPinned: z.boolean().optional(),
  }),
});
