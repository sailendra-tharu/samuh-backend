import { z } from 'zod';

export const InvestmentSchema = z.object({
  date: z.string().min(1, 'Date is required').optional(),
  investor: z.string().trim().min(1, 'Investor is required'),
  investment_amount: z.coerce.number().nonnegative().default(0),
  return: z.coerce.number().nonnegative().default(0),
  description: z.string().optional(),
  charge: z.coerce.number().nonnegative().default(0),
  status: z.string().trim().min(1).max(20).default('pending'),
});

export type InvestmentInput = z.infer<typeof InvestmentSchema>;
