import type { Request, Response } from 'express';
import {
  getDashboardService,
  getDashboardChartService,
} from '../../service/dashboard/dashboard.ts';

export const getDashboardController = async (req: Request, res: Response) => {
  try {
    const dashboard = await getDashboardService();

    return res.status(200).json({
      success: true,
      data: dashboard,
    });
  } catch (error) {
    console.error('Dashboard error:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to fetch dashboard',
    });
  }
};

export const getDashboardChartController = async (
  req: Request,
  res: Response
) => {
  try {
    const rawMonths = req.query.months;
    const months = rawMonths === undefined ? 12 : Number(rawMonths);

    if (!Number.isInteger(months) || months < 1 || months > 120) {
      return res.status(400).json({
        success: false,
        message: 'months must be an integer between 1 and 120',
      });
    }

    const data = await getDashboardChartService(months);

    return res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    console.error('Dashboard chart error:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to fetch dashboard chart data',
    });
  }
};
