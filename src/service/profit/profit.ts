import { pool } from '../../config/db.ts';
import type { ProfitInput } from '../../schema/profit/profit.ts';
import type { PaginationParams } from '../../utils/pagination.ts';

export const ProfitService = async (data: ProfitInput) => {
  const result = await pool.query(
    `INSERT INTO profit (date, description, amount)
     VALUES ($1, $2, $3)
     RETURNING *`,
    [data.date ?? new Date(), data.description, data.amount]
  );

  return result.rows[0];
};

export const ProfitListService = async (pagination: PaginationParams) => {
  const [result, countResult] = await Promise.all([
    pool.query(
      `SELECT * FROM profit
       ORDER BY date DESC, id DESC
       LIMIT $1 OFFSET $2`,
      [pagination.limit, pagination.offset]
    ),
    pool.query('SELECT COUNT(*)::int AS total FROM profit'),
  ]);

  return {
    data: result.rows,
    pagination: { ...pagination, total: countResult.rows[0].total },
  };
};

export const UpdateProfitService = async (
  id: number,
  data: Partial<ProfitInput>
) => {
  const fields = Object.entries(data);
  if (fields.length === 0) throw new Error('No fields provided for update');

  const setClause = fields
    .map(([key], index) => `"${key}" = $${index + 1}`)
    .join(', ');
  const values = fields.map(([, value]) => value);
  const result = await pool.query(
    `UPDATE profit SET ${setClause}
     WHERE id = $${values.length + 1}
     RETURNING *`,
    [...values, id]
  );

  return result.rows[0] || null;
};

export const DeleteProfitService = async (id: number) => {
  const result = await pool.query(
    'DELETE FROM profit WHERE id = $1 RETURNING *',
    [id]
  );

  return result.rows[0] || null;
};
