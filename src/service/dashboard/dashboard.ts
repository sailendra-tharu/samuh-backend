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

export const getDashboardChartService = async (months = 12) => {
  const { rows } = await pool.query(
    `
    WITH month_series AS (
      SELECT generate_series(
        date_trunc('month', CURRENT_DATE) - (($1::int - 1) * INTERVAL '1 month'),
        date_trunc('month', CURRENT_DATE),
        INTERVAL '1 month'
      ) AS month_start
    ),
    monthly_saving AS (
      SELECT
        date_trunc('month', date) AS month_start,
        COALESCE(SUM(payment), 0) AS collection_amount,
        COALESCE(SUM(new_member), 0) + COALESCE(SUM(fine_paid), 0) AS saving_profit
      FROM saving
      WHERE date >= date_trunc('month', CURRENT_DATE) - (($1::int - 1) * INTERVAL '1 month')
        AND date < date_trunc('month', CURRENT_DATE) + INTERVAL '1 month'
      GROUP BY date_trunc('month', date)
    ),
    monthly_loan_profit AS (
      SELECT
        date_trunc('month', date) AS month_start,
        COALESCE(SUM(renewal_paid), 0) + COALESCE(SUM(fine_paid), 0) + COALESCE(SUM(interest), 0) AS profit_amount
      FROM loan
      WHERE date >= date_trunc('month', CURRENT_DATE) - (($1::int - 1) * INTERVAL '1 month')
        AND date < date_trunc('month', CURRENT_DATE) + INTERVAL '1 month'
      GROUP BY date_trunc('month', date)
    ),
    monthly_investment_profit AS (
      SELECT
        date_trunc('month', date) AS month_start,
        COALESCE(SUM("return"), 0) AS profit_amount
      FROM investment
      WHERE date >= date_trunc('month', CURRENT_DATE) - (($1::int - 1) * INTERVAL '1 month')
        AND date < date_trunc('month', CURRENT_DATE) + INTERVAL '1 month'
      GROUP BY date_trunc('month', date)
    ),
    monthly_profit AS (
      SELECT
        date_trunc('month', date) AS month_start,
        COALESCE(SUM(amount), 0) AS profit_amount
      FROM profit
      WHERE date >= date_trunc('month', CURRENT_DATE) - (($1::int - 1) * INTERVAL '1 month')
        AND date < date_trunc('month', CURRENT_DATE) + INTERVAL '1 month'
      GROUP BY date_trunc('month', date)
    )
    SELECT
      TO_CHAR(ms.month_start, 'YYYY-MM') AS month,
      COALESCE(s.collection_amount, 0) AS total_collection,
      COALESCE(s.collection_amount, 0) AS saving,
      COALESCE(s.saving_profit, 0)
        + COALESCE(lp.profit_amount, 0)
        + COALESCE(ip.profit_amount, 0)
        + COALESCE(p.profit_amount, 0) AS profit
    FROM month_series ms
    LEFT JOIN monthly_saving s ON s.month_start = ms.month_start
    LEFT JOIN monthly_loan_profit lp ON lp.month_start = ms.month_start
    LEFT JOIN monthly_investment_profit ip ON ip.month_start = ms.month_start
    LEFT JOIN monthly_profit p ON p.month_start = ms.month_start
    ORDER BY ms.month_start ASC
    `,
    [months]
  );

  return rows;
};
