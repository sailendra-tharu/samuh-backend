import { z } from 'zod';

export const MembersSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters'),

  email: z.string().email('Invalid email address'),

  phone: z.string().min(10, 'Phone number must be at least 10 characters'),

  dob: z.coerce.date(),

  join_date: z.coerce.date().optional(),

  group: z.string().min(1, 'Group is required'),
});

export type MembersInput = z.infer<typeof MembersSchema>;
