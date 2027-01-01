import type { Request, Response } from 'express';
import { InvestmentSchema } from '../../schema/investment/investment.ts';
import {
  DeleteInvestmentService,
  InvestmentListService,
  InvestmentService,
  UpdateInvestmentService,
} from '../../service/investment/investment.ts';
import {
  getPaginationMeta,
  getPaginationParams,
} from '../../utils/pagination.ts';

export const InvestmentController = async (req: Request, res: Response) => {
  try {
    const validationResult = InvestmentSchema.safeParse(req.body);

    if (!validationResult.success) {
      return res.status(400).json({
        message: 'Invalid input data',
        errors: validationResult.error.flatten().fieldErrors,
      });
    }

    const investment = await InvestmentService(validationResult.data);

    return res.status(201).json({
      message: 'Investment created successfully',
      data: investment,
    });
  } catch (error: any) {
    console.error('Investment Controller Error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const InvestmentListController = async (req: Request, res: Response) => {
  try {
    const pagination = getPaginationParams(req.query.page, req.query.limit);

    if (!pagination) {
      return res.status(400).json({
        message:
          'Invalid pagination parameters. page must be a positive integer and limit must be between 1 and 100.',
      });
    }

    const result = await InvestmentListService(pagination);

    return res.status(200).json({
      message: 'Investments fetched successfully',
      data: result.data,
      pagination: getPaginationMeta(pagination, result.pagination.total),
    });
  } catch (error) {
    console.error('Investment List Controller Error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const UpdateInvestmentController = async (
  req: Request,
  res: Response
) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: 'Invalid investment ID' });
    }

    const updateSchema = InvestmentSchema.partial();
    const validationResult = updateSchema.safeParse(req.body);

    if (!validationResult.success) {
      return res.status(400).json({
        message: 'Invalid input data',
        errors: validationResult.error.flatten().fieldErrors,
      });
    }

    const investment = await UpdateInvestmentService(id, validationResult.data);

    if (!investment) {
      return res.status(404).json({ message: 'Investment not found' });
    }

    return res.status(200).json({
      message: 'Investment updated successfully',
      data: investment,
    });
  } catch (error: any) {
    console.error('Update Investment Controller Error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const DeleteInvestmentController = async (
  req: Request,
  res: Response
) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: 'Invalid investment ID' });
    }

    const investment = await DeleteInvestmentService(id);

    if (!investment) {
      return res.status(404).json({ message: 'Investment not found' });
    }

    return res.status(200).json({
      message: 'Investment deleted successfully',
      data: investment,
    });
  } catch (error) {
    console.error('Delete Investment Controller Error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};
