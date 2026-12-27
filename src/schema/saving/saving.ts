import { z } from 'zod';

export const SavingSchema = z.object({
  member_id: z.number().int().positive(),

  date: z.string().min(1, 'Date is required'),

  new_member: z.number().int().nonnegative().default(0),

  description: z.string().optional(),

  fine: z.number().int().nonnegative().default(0),

  fine_paid: z.number().int().nonnegative().default(0),

  payment: z.number().int().nonnegative().default(0),

  interest: z.number().int().nonnegative().default(0),
});

export type SavingInput = z.infer<typeof SavingSchema>;
