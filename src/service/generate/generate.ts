import { pool } from '../../config/db.ts';
import { tableToPdfBuffer } from '../../utils/pdfgenerator.ts';

const text = (value: unknown) => String(value ?? '');
const amount = (value: unknown) => Number(value ?? 0).toLocaleString('en-US');

export const generateSavingReportService = async () => {
  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    const updated = await client.query(`
  UPDATE saving
  SET fine_paid = COALESCE(fine_paid, 0) + fine,
      fine = 0
  WHERE fine > 0
`);
    console.log('Fines moved:', updated.rowCount);

    const { rows } = await client.query(`
      SELECT s.id, to_char(s.date, 'YYYY-MM-DD') AS date, m.name, m."group",
             s.new_member, s.description, s.fine, s.fine_paid,
             s.payment, s.interest
      FROM saving s
      JOIN members m ON m.id = s.member_id
      ORDER BY s.date ASC
    `);

    const pdf = await tableToPdfBuffer(
      'Savings',
      [
        [
          'ID',
          'Date',
          'Name',
          'Group',
          'New member',
          'Description',
          'Fine',
          'Fine paid',
          'Payment',
          'Interest',
        ],
        ...rows.map((s) => [
          text(s.id),
          text(s.date),
          text(s.name),
          text(s.group),
          amount(s.new_member),
          text(s.description),
          amount(s.fine),
          amount(s.fine_paid),
          amount(s.payment),
          amount(s.interest),
        ]),
      ],
      [50, 65, '*', 65, 65, '*', 50, 60, 65, 55]
    );

    await client.query('COMMIT');
    return pdf;
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
};

export const generateLoanReportService = async () => {
  const { rows } = await pool.query(`
    SELECT l.id, to_char(l.date, 'YYYY-MM-DD') AS date, m.name, l.term,
           l.status, l.renewal, l.renewal_paid, l.description,
           l.principal_amount, l.fine, l.fine_paid, l.interest, l.emi,
           l.paid_principal, l.remaining_principal
    FROM loan l
    JOIN members m ON m.id = l.member_id
    ORDER BY l.date DESC, l.id DESC
  `);

  return tableToPdfBuffer(
    'Loan',
    [
      [
        'ID',
        'Date',
        'Member',
        'Term',
        'Status',
        'Renewal',
        'Renewal paid',
        'Description',
        'Principal',
        'Fine',
        'Fine paid',
        'Interest',
        'EMI',
        'Paid principal',
        'Remaining principal',
      ],
      ...rows.map((l) => [
        text(l.id),
        text(l.date),
        text(l.name),
        text(l.term),
        text(l.status),
        text(l.renewal),
        text(l.renewal_paid),
        text(l.description),
        amount(l.principal_amount),
        amount(l.fine),
        amount(l.fine_paid),
        amount(l.interest),
        amount(l.emi),
        amount(l.paid_principal),
        amount(l.remaining_principal),
      ]),
    ],
    [45, 56, '*', 30, 38, 44, 44, '*', 48, 30, 36, 44, 40, 48, 54]
  );
};
