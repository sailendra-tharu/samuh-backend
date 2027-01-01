import { z } from 'zod';

export const LossSchema = z.object({
  date: z.string().min(1, 'Date cannot be empty').optional(),
  description: z.string().trim().min(1, 'Description is required'),
  amount: z.coerce.number().nonnegative().default(0),
});

export type LossInput = z.infer<typeof LossSchema>;
