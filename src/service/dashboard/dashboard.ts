import { pool } from '../../config/db.ts';

export const getDashboardService = async () => {
  const totalMember = await pool.query(
    `SELECT count (*) as total_members FROM members`
  );
  const totalSaving = await pool.query(
    `SELECT COALESCE(SUM(payment),0) AS total_saving FROM saving`
  );
  const totalLoanissued = await pool.query(
    `SELECT COALESCE(SUM(principal_amount),0) AS total_loan FROM loan`
  );
  const remainingLoan = await pool.query(
    `SELECT COALESCE(SUM(remaining_principal),0) AS remaining_loan FROM loan`
  );
  const paidLoan = await pool.query(
    `SELECT COALESCE(SUM(paid_principal),0) AS paid_loan FROM loan`
  );
  const activeLoan = await pool.query(
    `SELECT count(*) AS active_loan FROM loan WHERE status='active'`
  );
  const outstandingLoan = await pool.query(
    `SELECT COALESCE(SUM(remaining_principal), 0) AS outstanding_loan FROM loan`
  );
  return {
    totalMembers: totalMember.rows[0].total_members,
    totalSaving: totalSaving.rows[0].total_saving,
    totalLoanissued: totalLoanissued.rows[0].total_loan,
    remainingLoan: remainingLoan.rows[0].remaining_loan,
    paidLoan: paidLoan.rows[0].paid_loan,
    activeLoan: activeLoan.rows[0].active_loan,
    outstandingLoan: outstandingLoan.rows[0].outstanding_loan,
  };
};
