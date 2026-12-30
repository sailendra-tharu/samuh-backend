import { pool } from '../../config/db.ts';
import { htmlToPdfBuffer } from '../../utils/pdfgenerator.ts';

export const generateSavingReportService = async () => {
  const result = await pool.query(`
    SELECT
      m.name,
      s.date,
      s.payment
    FROM saving s
    JOIN members m ON m.id = s.member_id
    ORDER BY s.date ASC
  `);

  const savings = result.rows;

  const totalSaving = savings.reduce(
    (total, item) => total + Number(item.payment),
    0
  );

  const tableRows = savings
    .map(
      (item) => `
    <tr>
      <td>${item.name}</td>
      <td>${new Date(item.date).toLocaleDateString()}</td>
      <td>Rs. ${item.payment}</td>
    </tr>
  `
    )
    .join('');

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          body {
            font-family: Arial, sans-serif;
            padding: 20px;
          }

          h1 {
            text-align: center;
            color: #1e2612;
          }

          table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 20px;
          }

          th, td {
            border: 1px solid #ddd;
            padding: 10px;
            text-align: left;
          }

          th {
            background: #1e2612;
            color: white;
          }

          .total {
            margin-top: 20px;
            text-align: right;
            font-weight: bold;
          }
        </style>
      </head>

      <body>
        <h1>Monthly Saving Report</h1>

        <table>
          <thead>
            <tr>
              <th>Member</th>
              <th>Date</th>
              <th>Saving Amount</th>
            </tr>
          </thead>

          <tbody>
            ${tableRows}
          </tbody>
        </table>

        <div class="total">
          Total Saving: Rs. ${totalSaving}
        </div>
      </body>
    </html>
  `;

  return await htmlToPdfBuffer(html);
};

export const generateLoanReportService = async () => {
  const result = await pool.query(`
    SELECT
      m.name,
      l.date,
      l.status,
      l.principal_amount,
      l.paid_principal,
      l.remaining_principal,
      l.interest,
      l.fine
    FROM loan l
    JOIN members m ON m.id = l.member_id
    ORDER BY l.date DESC, l.id DESC
  `);

  const loans = result.rows;

  const totalPrincipal = loans.reduce(
    (total, item) => total + Number(item.principal_amount),
    0
  );
  const totalRemaining = loans.reduce(
    (total, item) => total + Number(item.remaining_principal),
    0
  );

  const tableRows = loans
    .map(
      (item) => `
    <tr>
      <td>${item.name}</td>
      <td>${new Date(item.date).toLocaleDateString()}</td>
      <td>${item.status}</td>
      <td>Rs. ${item.principal_amount}</td>
      <td>Rs. ${item.paid_principal}</td>
      <td>Rs. ${item.remaining_principal}</td>
      <td>Rs. ${item.interest}</td>
      <td>Rs. ${item.fine}</td>
    </tr>
  `
    )
    .join('');

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; padding: 20px; }
          h1 { text-align: center; color: #1e2612; }
          table { width: 100%; border-collapse: collapse; margin-top: 20px; }
          th, td { border: 1px solid #ddd; padding: 8px; text-align: left; font-size: 12px; }
          th { background: #1e2612; color: white; }
          .totals { margin-top: 20px; text-align: right; font-weight: bold; }
        </style>
      </head>
      <body>
        <h1>Loan Report</h1>
        <table>
          <thead>
            <tr>
              <th>Member</th>
              <th>Date</th>
              <th>Status</th>
              <th>Principal</th>
              <th>Paid Principal</th>
              <th>Remaining</th>
              <th>Interest</th>
              <th>Fine</th>
            </tr>
          </thead>
          <tbody>${tableRows}</tbody>
        </table>
        <div class="totals">
          <div>Total Principal: Rs. ${totalPrincipal}</div>
          <div>Total Remaining Principal: Rs. ${totalRemaining}</div>
        </div>
      </body>
    </html>
  `;

  return await htmlToPdfBuffer(html);
};
