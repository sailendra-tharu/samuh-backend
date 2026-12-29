import { pool } from '../../config/db.ts';
import type {
  MembersData,
  UpdateMembersData,
} from '../../schema/members/members.ts';
import type { PaginationParams } from '../../utils/pagination.ts';

export type MemberDocumentUrls = Partial<{
  photo_url: string;
  citizenship_front_url: string;
  citizenship_back_url: string;
  dob_url: string;
}>;

export const GetMembersService = async ({ limit, skip }: PaginationParams) => {
  // Fetch paginated members
  const members = await pool.query(
    `SELECT * FROM members
     ORDER BY id DESC
     LIMIT $1 OFFSET $2`,
    [limit, skip]
  );

  // Get total members count
  const count = await pool.query('SELECT COUNT(*) FROM members');

  return {
    data: members.rows,
    totalItems: Number(count.rows[0].count),
  };
};
export const CreateMemberService = async (
  data: MembersData,
  documents: MemberDocumentUrls = {}
) => {
  const { name, email, phone, dob, join_date, group } = data;

  const result = await pool.query(
    `INSERT INTO members
      (name, email, phone, dob, join_date, "group", photo_url,
       citizenship_front_url, citizenship_back_url, dob_url)
     VALUES ($1, $2, $3, $4, COALESCE($5::date, CURRENT_DATE), $6, $7, $8, $9, $10)
     RETURNING *`,
    [
      name,
      email ?? null,
      phone ?? null,
      dob ?? null,
      join_date ?? null,
      group,
      documents.photo_url ?? null,
      documents.citizenship_front_url ?? null,
      documents.citizenship_back_url ?? null,
      documents.dob_url ?? null,
    ]
  );

  return result.rows[0];
};

export const UpdateMemberService = async (
  id: number,
  data: UpdateMembersData,
  documents: MemberDocumentUrls = {}
) => {
  const updates: Record<string, unknown> = { ...data, ...documents };
  const columns: Record<string, string> = {
    name: 'name',
    email: 'email',
    phone: 'phone',
    dob: 'dob',
    join_date: 'join_date',
    group: '"group"',
    photo_url: 'photo_url',
    citizenship_front_url: 'citizenship_front_url',
    citizenship_back_url: 'citizenship_back_url',
    dob_url: 'dob_url',
  };
  const entries = Object.entries(updates).filter(
    ([key, value]) => columns[key] && value !== undefined
  );

  if (entries.length === 0) return null;

  const assignments = entries.map(
    ([key], index) => `${columns[key]} = $${index + 1}`
  );
  assignments.push('updated_at = CURRENT_TIMESTAMP');
  const values = entries.map(([, value]) => value ?? null);

  const result = await pool.query(
    `UPDATE members
     SET ${assignments.join(', ')}
     WHERE id = $${values.length + 1}
     RETURNING *`,
    [...values, id]
  );

  return result.rows[0] ?? null;
};

export const DeleteMemberService = async (id: number) => {
  const result = await pool.query(
    `DELETE FROM members
     WHERE id = $1
     RETURNING *`,
    [id]
  );

  return result.rows[0] ?? null;
};
