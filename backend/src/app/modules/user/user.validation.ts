import { z } from 'zod';

export const createUserValidation = z.object({
  body: z.object({
    username: z
      .string({ required_error: 'Username is required' })
      .trim()
      .min(2, 'Username must be at least 2 characters')
      .max(40)
      .regex(/^[a-zA-Z0-9_.-]+$/, 'Username can only contain letters, numbers, _, ., -'),
    password: z
      .string({ required_error: 'Password is required' })
      .min(4, 'Password must be at least 4 characters')
      .max(100),
    role: z.enum(['super_admin', 'student']).optional().default('student'),
    displayName: z.string().trim().max(80).optional(),
  }),
});

export const deleteUserValidation = z.object({
  params: z.object({
    id: z.string().min(1),
  }),
});
