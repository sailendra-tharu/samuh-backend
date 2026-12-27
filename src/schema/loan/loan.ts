import { z } from 'zod';

export const LoanSchema = z.object({
  member_id: z.number().int().positive(),

  date: z.coerce.date().optional(),

  term: z.number().int().positive(),

  status: z.enum(['active', 'completed', 'defaulted']).default('active'),

  renewal: z.number().int().nonnegative().default(0),

  renewal_paid: z.number().int().nonnegative().default(0),

  description: z.string().optional().nullable(),

  principal_amount: z.number().int().positive(),

  fine: z.number().int().nonnegative().default(0),

  fine_paid: z.number().int().nonnegative().default(0),

  interest: z.number().int().nonnegative().default(0),

  emi: z.number().int().nonnegative().default(0),

  paid_principal: z.number().int().nonnegative().default(0),

  remaining_principal: z.number().int().nonnegative(),
});

export type LoanInput = z.infer<typeof LoanSchema>;
