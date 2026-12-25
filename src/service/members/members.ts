import { pool } from '../../config/db.ts';
import type { MembersInput } from '../../schema/members/members.ts';

export const MembersListService = async () => {
  const result = await pool.query('SELECT * FROM members');
  return result.rows;
};

export const MembersService = async (data: MembersInput) => {
  const { name, email, phone, dob, join_date, group } = data;

  const result = await pool.query(
    `INSERT INTO members
      (name, email, phone, dob, join_date, "group")
     VALUES ($1, $2, $3, $4, COALESCE($5::date, CURRENT_DATE), $6)
     RETURNING *`,
    [name, email || null, phone || null, dob || null, join_date || null, group]
  );

  return result.rows[0];
};
