import { pool } from '../../config/db.ts';

export const getDashboardService = async () => {
  const { rows } = await pool.query(`
    SELECT
      (SELECT COUNT(*) FROM members) AS total_members,
      (SELECT COALESCE(SUM(payment), 0) FROM saving) AS total_saving,
      COALESCE(SUM(principal_amount), 0) AS total_loan,
      COALESCE(SUM(remaining_principal), 0) AS remaining_loan,
      COALESCE(SUM(paid_principal), 0) AS paid_loan,
      COUNT(*) FILTER (WHERE status = 'active') AS active_loan
    FROM loan
  `);

  const data = rows[0];

  return {
    totalMembers: data.total_members,
    totalSaving: data.total_saving,
    totalLoanissued: data.total_loan,
    remainingLoan: data.remaining_loan,
    paidLoan: data.paid_loan,
    activeLoan: data.active_loan,
    outstandingLoan: data.remaining_loan,
  };
};
