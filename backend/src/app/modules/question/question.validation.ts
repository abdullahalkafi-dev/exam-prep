import { z } from 'zod';

const answerTableZod = z.object({
  headers: z.array(z.string()).min(1),
  rows: z.array(z.array(z.string())),
});

const answerPointZod = z.object({
  title: z.string().trim().optional(),
  text: z.string().trim().min(1),
});

export const createQuestionValidation = z.object({
  body: z.object({
    chapterId: z.string().min(1),
    subjectId: z.string().min(1),
    bookQuestionNo: z.string().trim().min(1),
    category: z.enum(['small', 'medium', 'large']),
    questionText: z.string().trim().min(1),
    alternativeQuestions: z.array(z.string().trim()).optional().default([]),
    answerType: z.enum(['text', 'table', 'structured', 'list']).optional().default('text'),
    answerText: z.string().trim().min(1),
    answerTable: answerTableZod.optional(),
    answerPoints: z.array(answerPointZod).optional(),
    examTip: z.string().trim().optional(),
    diagramKey: z.string().trim().optional(),
    visualKey: z.string().trim().optional(),
    easySummary: z.string().trim().min(1),
    keyLines: z.array(z.string().trim().min(1)).min(1),
    isImportant: z.boolean().optional().default(true),
    pageRef: z.string().trim().optional(),
    order: z.number().int().optional().default(1),
  }),
});

export const updateQuestionValidation = z.object({
  params: z.object({ id: z.string().min(1) }),
  body: z.object({
    bookQuestionNo: z.string().trim().min(1).optional(),
    category: z.enum(['small', 'medium', 'large']).optional(),
    questionText: z.string().trim().min(1).optional(),
    alternativeQuestions: z.array(z.string().trim()).optional(),
    answerType: z.enum(['text', 'table', 'structured', 'list']).optional(),
    answerText: z.string().trim().min(1).optional(),
    answerTable: answerTableZod.optional(),
    answerPoints: z.array(answerPointZod).optional(),
    examTip: z.string().trim().optional(),
    diagramKey: z.string().trim().optional(),
    visualKey: z.string().trim().optional(),
    easySummary: z.string().trim().min(1).optional(),
    keyLines: z.array(z.string().trim().min(1)).optional(),
    isImportant: z.boolean().optional(),
    pageRef: z.string().trim().optional(),
    order: z.number().int().optional(),
  }),
});

export const toggleImportantValidation = z.object({
  params: z.object({ id: z.string().min(1) }),
  body: z.object({
    isImportant: z.boolean().optional(),
  }),
});
