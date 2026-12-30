import type { Request, Response } from 'express';
import {
  generateLoanReportService,
  generateSavingReportService,
} from '../../service/generate/generate.ts';

export const generateSavingReport = async (req: Request, res: Response) => {
  try {
    const pdfBuffer = await generateSavingReportService();

    res.setHeader('Content-Type', 'application/pdf');

    res.setHeader(
      'Content-Disposition',
      'attachment; filename="saving-report.pdf"'
    );

    res.send(pdfBuffer);
  } catch (error) {
    console.error('PDF generation error:', error);

    res.status(500).json({
      message: 'Failed to generate saving report',
    });
  }
};

export const generateLoanReport = async (req: Request, res: Response) => {
  try {
    const pdfBuffer = await generateLoanReportService();

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      'attachment; filename="loan-report.pdf"'
    );

    res.send(pdfBuffer);
  } catch (error) {
    console.error('Loan PDF generation error:', error);

    res.status(500).json({
      message: 'Failed to generate loan report',
    });
  }
};
