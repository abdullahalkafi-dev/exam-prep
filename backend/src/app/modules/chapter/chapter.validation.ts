import { z } from 'zod';

export const createChapterValidation = z.object({
  body: z.object({
    subjectId: z.string().min(1),
    chapterNumber: z.number().int().min(1),
    title: z.string().trim().min(1),
    englishTitle: z.string().trim().min(1),
    summary: z.string().trim().optional(),
    audioUrl: z.string().trim().optional(),
    videoUrl: z.string().trim().optional(),
    mediaNote: z.string().trim().optional(),
    visualKey: z.string().trim().optional(),
    order: z.number().int().optional().default(1),
  }),
});

export const updateChapterValidation = z.object({
  params: z.object({ id: z.string().min(1) }),
  body: z.object({
    chapterNumber: z.number().int().min(1).optional(),
    title: z.string().trim().min(1).optional(),
    englishTitle: z.string().trim().min(1).optional(),
    summary: z.string().trim().optional(),
    audioUrl: z.string().trim().optional(),
    videoUrl: z.string().trim().optional(),
    mediaNote: z.string().trim().optional(),
    visualKey: z.string().trim().optional(),
    order: z.number().int().optional(),
  }),
});
