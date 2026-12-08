import { z } from 'zod';

export const upsertProgressValidation = z.object({
  params: z.object({
    questionId: z.string().min(1),
  }),
  body: z.object({
    status: z.enum(['studied', 'needs_revision', 'unseen']).optional(),
    bookmarked: z.boolean().optional(),
  }),
});
