import { pool } from '../../config/db.ts';

export const getDashboardService = async () => {
  const { rows } = await pool.query(`
    WITH latest_member_loans AS (
      SELECT DISTINCT ON (member_id)
        member_id,
        principal_amount,
        remaining_principal,
        paid_principal,
        status
      FROM loan
      ORDER BY member_id, date DESC, id DESC
    )
    SELECT
      (SELECT COUNT(*) FROM members) AS total_members,
      (SELECT COALESCE(SUM(payment), 0) FROM saving) AS total_saving,
      COALESCE(SUM(principal_amount), 0) AS total_loan,
      COALESCE(SUM(remaining_principal), 0) AS remaining_loan,
      COALESCE(SUM(paid_principal), 0) AS paid_loan,
      COUNT(*) FILTER (WHERE status = 'active') AS active_loan,
      (SELECT COALESCE(SUM(investment_amount), 0) FROM investment) AS investment_funds,
      (SELECT COALESCE(SUM(new_member), 0) + COALESCE(SUM(fine_paid), 0)
       FROM saving) AS saving_profit,
      (SELECT COALESCE(SUM(renewal_paid), 0)
            + COALESCE(SUM(fine_paid), 0)
            + COALESCE(SUM(interest), 0)
       FROM loan) AS loan_profit,
      (SELECT COALESCE(SUM("return"), 0) FROM investment) AS investment_return,
      (SELECT COALESCE(SUM(amount), 0) FROM profit) AS profit_amount,
      (SELECT COALESCE(SUM(amount), 0) FROM loss) AS loss_amount
    FROM latest_member_loans
  `);

  const data = rows[0];

  const totalProfit =
    Number(data.saving_profit ?? 0) +
    Number(data.loan_profit ?? 0) +
    Number(data.investment_return ?? 0) +
    Number(data.profit_amount ?? 0);

  return {
    totalMembers: data.total_members,
    totalSaving: data.total_saving,
    totalLoanissued: data.total_loan,
    remainingLoan: data.remaining_loan,
    paidLoan: data.paid_loan,
    activeLoan: data.active_loan,
    outstandingLoan: data.remaining_loan,
    investmentFunds: data.investment_funds,
    totalProfit,
    totalLoss: data.loss_amount,
  };
};
