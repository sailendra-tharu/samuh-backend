import { z } from 'zod';

export const MembersSchema = z.object({
  name: z.string().min(3, 'Name must '),

  email: z.string().email('Invalid email address'),

  phone: z.string().min(10, 'Phone number must be at least 10 digits'),

  dob: z.coerce.date(),

  join_date: z.coerce.date(),

  group: z.string().min(1, 'Group is required'),
});

export type MembersInput = z.input<typeof MembersSchema>;
export type MembersData = z.output<typeof MembersSchema>;
