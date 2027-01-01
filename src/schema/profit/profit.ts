import { z } from 'zod';

export const ProfitSchema = z.object({
  date: z.string().min(1, 'Date cannot be empty').optional(),
  description: z.string().trim().min(1, 'Description is required'),
  amount: z.coerce.number().nonnegative().default(0),
});

export type ProfitInput = z.infer<typeof ProfitSchema>;
