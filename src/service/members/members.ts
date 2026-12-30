import { pool } from '../../config/db.ts';
import type { MembersInput } from '../../schema/members/members.ts';
import type { MembersData } from '../../schema/members/members.ts';
import type { PaginationParams } from '../../utils/pagination.ts';

export const MembersListService = async (pagination: PaginationParams) => {
  const [result, countResult] = await Promise.all([
    pool.query('SELECT * FROM members ORDER BY id DESC LIMIT $1 OFFSET $2', [
      pagination.limit,
      pagination.offset,
    ]),
    pool.query('SELECT COUNT(*)::int AS total FROM members'),
  ]);

  return {
    data: result.rows,
    pagination: { ...pagination, total: countResult.rows[0].total },
  };
};

export const MembersService = async (data: MembersData) => {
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

export const UpdateMemberService = async (id: number, data: MembersInput) => {
  const { name, email, phone, dob, join_date, group } = data;

  const result = await pool.query(
    `UPDATE members
     SET
       name = $1,
       email = $2,
       phone = $3,
       dob = $4,
       join_date = $5,
       "group" = $6
     WHERE id = $7
     RETURNING *`,
    [
      name,
      email || null,
      phone || null,
      dob || null,
      join_date || null,
      group,
      id,
    ]
  );

  return result.rows[0];
};

export const DeleteMemberService = async (id: number) => {
  const result = await pool.query(
    `DELETE FROM members
     WHERE id = $1
     RETURNING *`,
    [id]
  );

  return result.rows[0];
};
