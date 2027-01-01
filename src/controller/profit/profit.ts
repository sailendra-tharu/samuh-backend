import type { Request, Response } from 'express';
import { ProfitSchema } from '../../schema/profit/profit.ts';
import {
  DeleteProfitService,
  ProfitListService,
  ProfitService,
  UpdateProfitService,
} from '../../service/profit/profit.ts';
import {
  getPaginationMeta,
  getPaginationParams,
} from '../../utils/pagination.ts';

export const ProfitController = async (req: Request, res: Response) => {
  try {
    const parsed = ProfitSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        message: 'Invalid input data',
        errors: parsed.error.flatten().fieldErrors,
      });
    }

    const profit = await ProfitService(parsed.data);
    return res
      .status(201)
      .json({ message: 'Profit created successfully', data: profit });
  } catch (error) {
    console.error('Profit Controller Error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const ProfitListController = async (req: Request, res: Response) => {
  try {
    const pagination = getPaginationParams(req.query.page, req.query.limit);
    if (!pagination) {
      return res.status(400).json({
        message:
          'Invalid pagination parameters. page must be a positive integer and limit must be between 1 and 100.',
      });
    }

    const result = await ProfitListService(pagination);
    return res.status(200).json({
      message: 'Profits fetched successfully',
      data: result.data,
      pagination: getPaginationMeta(pagination, result.pagination.total),
    });
  } catch (error) {
    console.error('Profit List Controller Error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const UpdateProfitController = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: 'Invalid profit ID' });
    }

    const parsed = ProfitSchema.partial().safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        message: 'Invalid input data',
        errors: parsed.error.flatten().fieldErrors,
      });
    }
    if (Object.keys(parsed.data).length === 0) {
      return res
        .status(400)
        .json({ message: 'At least one field is required to update' });
    }

    const profit = await UpdateProfitService(id, parsed.data);
    if (!profit) return res.status(404).json({ message: 'Profit not found' });

    return res
      .status(200)
      .json({ message: 'Profit updated successfully', data: profit });
  } catch (error) {
    console.error('Update Profit Controller Error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const DeleteProfitController = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: 'Invalid profit ID' });
    }

    const profit = await DeleteProfitService(id);
    if (!profit) return res.status(404).json({ message: 'Profit not found' });

    return res
      .status(200)
      .json({ message: 'Profit deleted successfully', data: profit });
  } catch (error) {
    console.error('Delete Profit Controller Error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};
