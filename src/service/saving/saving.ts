import { pool } from '../../config/db.ts';
import type { SavingInput } from '../../schema/saving/saving.ts';
import type { PaginationParams } from '../../utils/pagination.ts';

// CREATE SAVING
export const SavingService = async (data: SavingInput) => {
  const {
    member_id,
    date,
    new_member,
    description,
    fine,
    fine_paid,
    payment,
    interest,
  } = data;

  const result = await pool.query(
    `INSERT INTO saving (
      member_id,
      date,
      new_member,
      description,
      fine,
      fine_paid,
      payment,
      interest
    )
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
    RETURNING *`,
    [
      member_id,
      date,
      new_member,
      description ?? null,
      fine,
      fine_paid,
      payment,
      interest,
    ]
  );

  return result.rows[0];
};

// GET ALL SAVINGS
export const SavingListService = async (pagination: PaginationParams) => {
  const [result, countResult] = await Promise.all([
    pool.query(
      `SELECT
      saving.*,
      members.name AS member_name,
      members.group AS member_group
    FROM saving
    INNER JOIN members
      ON saving.member_id = members.id
    ORDER BY saving.date DESC, saving.id DESC
    LIMIT $1 OFFSET $2`,
      [pagination.limit, pagination.offset]
    ),
    pool.query('SELECT COUNT(*)::int AS total FROM saving'),
  ]);

  return {
    data: result.rows,
    pagination: { ...pagination, total: countResult.rows[0].total },
  };
};

// UPDATE SAVING
export const UpdateSavingService = async (id: number, data: SavingInput) => {
  const {
    member_id,
    date,
    new_member,
    description,
    fine,
    fine_paid,
    payment,
    interest,
  } = data;

  const result = await pool.query(
    `UPDATE saving
    SET
      member_id = $1,
      date = $2,
      new_member = $3,
      description = $4,
      fine = $5,
      fine_paid = $6,
      payment = $7,
      interest = $8
    WHERE id = $9
    RETURNING *`,
    [
      member_id,
      date,
      new_member,
      description ?? null,
      fine,
      fine_paid,
      payment,
      interest,
      id,
    ]
  );

  return result.rows[0] || null;
};

// DELETE SAVING
export const DeleteSavingService = async (id: number) => {
  const result = await pool.query(
    `DELETE FROM saving
    WHERE id = $1
    RETURNING id`,
    [id]
  );

  return (result.rowCount ?? 0) > 0;
};
