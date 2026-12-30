import { pool } from '../../config/db.ts';
import { tableToPdfBuffer } from '../../utils/pdfgenerator.ts';

export const generateSavingReportService = async () => {
  const { rows: savings } = await pool.query(`
    SELECT m.name, s.date, s.payment
    FROM saving s
    JOIN members m ON m.id = s.member_id
    ORDER BY s.date ASC
  `);

  const totalSaving = savings.reduce(
    (total, item) => total + Number(item.payment),
    0
  );

  return tableToPdfBuffer(
    'Monthly Saving Report',
    [
      ['Member', 'Date', 'Saving Amount'],
      ...savings.map((s) => [
        String(s.name),
        new Date(s.date).toLocaleDateString(),
        `Rs. ${s.payment}`,
      ]),
    ],
    [`Total Saving: Rs. ${totalSaving}`]
  );
};

export const generateLoanReportService = async () => {
  const { rows: loans } = await pool.query(`
    SELECT m.name, l.date, l.status, l.principal_amount,
           l.paid_principal, l.remaining_principal, l.interest, l.fine
    FROM loan l
    JOIN members m ON m.id = l.member_id
    ORDER BY l.date DESC, l.id DESC
  `);

  const totalPrincipal = loans.reduce(
    (total, item) => total + Number(item.principal_amount),
    0
  );
  const totalRemaining = loans.reduce(
    (total, item) => total + Number(item.remaining_principal),
    0
  );

  return tableToPdfBuffer(
    'Loan Report',
    [
      [
        'Member',
        'Date',
        'Status',
        'Principal',
        'Paid',
        'Remaining',
        'Interest',
        'Fine',
      ],
      ...loans.map((l) => [
        String(l.name),
        new Date(l.date).toLocaleDateString(),
        String(l.status),
        `Rs. ${l.principal_amount}`,
        `Rs. ${l.paid_principal}`,
        `Rs. ${l.remaining_principal}`,
        `Rs. ${l.interest}`,
        `Rs. ${l.fine}`,
      ]),
    ],
    [
      `Total Principal: Rs. ${totalPrincipal}`,
      `Total Remaining Principal: Rs. ${totalRemaining}`,
    ]
  );
};
