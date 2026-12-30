import { pool } from '../../config/db.ts';
import type { LoanInput } from '../../schema/loan/loan.ts';
import type { PaginationParams } from '../../utils/pagination.ts';

// CREATE LOAN
export const LoanService = async (data: LoanInput) => {
  const {
    member_id,
    date,
    term,
    status,
    renewal,
    renewal_paid,
    description,
    principal_amount,
    fine,
    fine_paid,
    interest,
    emi,
    paid_principal,
    remaining_principal,
  } = data;

  const result = await pool.query(
    `INSERT INTO loan (
      member_id,
      date,
      term,
      status,
      renewal,
      renewal_paid,
      description,
      principal_amount,
      fine,
      fine_paid,
      interest,
      emi,
      paid_principal,
      remaining_principal
    )
    VALUES (
      $1, $2, $3, $4, $5, $6, $7,
      $8, $9, $10, $11, $12, $13, $14
    )
    RETURNING *`,
    [
      member_id,
      date ?? new Date(),
      term,
      status,
      renewal,
      renewal_paid,
      description ?? null,
      principal_amount,
      fine,
      fine_paid,
      interest,
      emi,
      paid_principal,
      remaining_principal,
    ]
  );

  return result.rows[0];
};

// GET ALL LOANS
export const LoanListService = async (pagination: PaginationParams) => {
  const [result, countResult] = await Promise.all([
    pool.query(
      `
    SELECT
      loan.*,
      members.name AS member_name
    FROM loan
    INNER JOIN members ON loan.member_id = members.id
    ORDER BY loan.id DESC
    LIMIT $1 OFFSET $2
  `,
      [pagination.limit, pagination.offset]
    ),
    pool.query('SELECT COUNT(*)::int AS total FROM loan'),
  ]);

  return {
    data: result.rows,
    pagination: { ...pagination, total: countResult.rows[0].total },
  };
};

// GET LOANS BY MEMBER ID
export const LoanByMemberService = async (
  member_id: number,
  pagination: PaginationParams
) => {
  const [result, countResult] = await Promise.all([
    pool.query(
      `SELECT
      loan.*,
      members.name AS member_name
     FROM loan
     INNER JOIN members ON loan.member_id = members.id
     WHERE loan.member_id = $1
     ORDER BY loan.id DESC
     LIMIT $2 OFFSET $3`,
      [member_id, pagination.limit, pagination.offset]
    ),
    pool.query('SELECT COUNT(*)::int AS total FROM loan WHERE member_id = $1', [
      member_id,
    ]),
  ]);

  return {
    data: result.rows,
    pagination: { ...pagination, total: countResult.rows[0].total },
  };
};

// UPDATE LOAN
export const UpdateLoanService = async (
  id: number,
  data: Partial<LoanInput>
) => {
  const fields = Object.entries(data).filter(([key]) => key !== 'member_id');

  if (fields.length === 0) {
    throw new Error('No fields provided for update');
  }

  const setQuery = fields
    .map(([key], index) => `"${key}" = $${index + 1}`)
    .join(', ');

  const values = fields.map(([, value]) => value);

  const result = await pool.query(
    `UPDATE loan
     SET ${setQuery}
     WHERE id = $${values.length + 1}
     RETURNING *`,
    [...values, id]
  );

  return result.rows[0];
};

// DELETE LOAN
export const DeleteLoanService = async (id: number) => {
  const result = await pool.query(
    `DELETE FROM loan WHERE id = $1 RETURNING *`,
    [id]
  );

  return result.rows[0];
};
