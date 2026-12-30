import PDFDocument from 'pdfkit';

export function tableToPdfBuffer(
  title: string,
  rows: string[][],
  widths: (number | '*')[]
): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: 'A4',
      layout: 'landscape',
      margin: 28,
    });
    const chunks: Buffer[] = [];

    doc.on('data', (chunk) => chunks.push(chunk));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);

    doc.fontSize(18).fillColor('#0f172a').text(`Hamro Samuh - ${title} Report`);
    doc
      .fontSize(9)
      .fillColor('#64748b')
      .text(
        `Generated: ${new Date().toLocaleString('en-US', { timeZone: 'Asia/Kathmandu' })}`
      );
    doc.moveDown();

    doc
      .fontSize(8)
      .fillColor('#475569')
      .table({
        columnStyles: widths.map((width) => ({ width })),
        defaultStyle: { border: 0.5, borderColor: '#cbd5e1', padding: 4 },
        rowStyles: (row) =>
          row === 0 ? { backgroundColor: '#059669', textColor: 'white' } : {},
        data: rows,
      });

    doc.end();
  });
}
