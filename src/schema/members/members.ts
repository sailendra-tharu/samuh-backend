import { z } from 'zod';

const nullableText = (schema: z.ZodType<string>) =>
  z.preprocess(
    (value) => (value === '' ? null : value),
    schema.nullable().optional()
  );

const nullableDate = z.preprocess(
  (value) => (value === '' ? null : value),
  z.coerce.date().nullable().optional()
);

export const MembersSchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(150),
  email: nullableText(
    z.string().trim().email('Invalid email address').max(150)
  ),
  phone: nullableText(
    z.string().trim().max(20, 'Phone must be 20 characters or fewer')
  ),
  dob: nullableDate,
  join_date: nullableDate,
  group: z.string().trim().min(1, 'Group is required').max(255),
});

export const UpdateMembersSchema = MembersSchema.partial();

export type MembersInput = z.input<typeof MembersSchema>;
export type MembersData = z.output<typeof MembersSchema>;
export type UpdateMembersData = z.output<typeof UpdateMembersSchema>;
