import PDFDocument from 'pdfkit';

export function tableToPdfBuffer(
  title: string,
  rows: string[][],
  totals: string[]
): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ size: 'A4', margin: 40 });
    const chunks: Buffer[] = [];

    doc.on('data', (chunk) => chunks.push(chunk));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);

    doc.fontSize(18).text(title, { align: 'center' }).moveDown();
    doc.fontSize(9).table({ data: rows });
    doc.moveDown();
    totals.forEach((line) => doc.text(line, { align: 'right' }));
    doc.end();
  });
}
