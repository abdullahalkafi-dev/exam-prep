import { z } from 'zod';

export const loginValidation = z.object({
  body: z.object({
    username: z.string({ required_error: 'Username is required' }).trim().min(1),
    password: z.string({ required_error: 'Password is required' }).min(1),
  }),
});
