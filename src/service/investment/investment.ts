import { pool } from '../../config/db.ts';
import type { InvestmentInput } from '../../schema/investment/investment.ts';
import type { PaginationParams } from '../../utils/pagination.ts';

export const InvestmentService = async (data: InvestmentInput) => {
  const {
    date,
    investor,
    investment_amount,
    return: investmentReturn,
    description,
    charge,
    status,
  } = data;

  const result = await pool.query(
    `INSERT INTO investment (
      date,
      investor,
      investment_amount,
      "return",
      description,
      charge,
      status
    )
    VALUES ($1, $2, $3, $4, $5, $6, $7)
    RETURNING *`,
    [
      date ?? new Date(),
      investor,
      investment_amount,
      investmentReturn,
      description ?? null,
      charge,
      status,
    ]
  );

  return result.rows[0];
};

export const InvestmentListService = async (pagination: PaginationParams) => {
  const [result, countResult] = await Promise.all([
    pool.query(
      `SELECT *
       FROM investment
       ORDER BY date DESC, id DESC
       LIMIT $1 OFFSET $2`,
      [pagination.limit, pagination.offset]
    ),
    pool.query('SELECT COUNT(*)::int AS total FROM investment'),
  ]);

  return {
    data: result.rows,
    pagination: { ...pagination, total: countResult.rows[0].total },
  };
};

export const UpdateInvestmentService = async (
  id: number,
  data: Partial<InvestmentInput>
) => {
  const fields = Object.entries(data);

  if (fields.length === 0) {
    throw new Error('No fields provided for update');
  }

  const setQuery = fields
    .map(([key], index) => {
      const column = key === 'return' ? '"return"' : `"${key}"`;
      return `${column} = $${index + 1}`;
    })
    .join(', ');

  const values = fields.map(([key, value]) =>
    key === 'description' && value === undefined ? null : value
  );

  const result = await pool.query(
    `UPDATE investment
     SET ${setQuery}, updated_at = CURRENT_TIMESTAMP
     WHERE id = $${values.length + 1}
     RETURNING *`,
    [...values, id]
  );

  return result.rows[0] || null;
};

export const DeleteInvestmentService = async (id: number) => {
  const result = await pool.query(
    'DELETE FROM investment WHERE id = $1 RETURNING *',
    [id]
  );

  return result.rows[0] || null;
};
