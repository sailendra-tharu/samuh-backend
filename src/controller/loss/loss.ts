import type { Request, Response } from 'express';
import { LossSchema } from '../../schema/loss/loss.ts';
import {
  DeleteLossService,
  LossListService,
  LossService,
  UpdateLossService,
} from '../../service/loss/loss.ts';
import {
  getPaginationMeta,
  getPaginationParams,
} from '../../utils/pagination.ts';

export const LossController = async (req: Request, res: Response) => {
  try {
    const parsed = LossSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        message: 'Invalid input data',
        errors: parsed.error.flatten().fieldErrors,
      });
    }

    const loss = await LossService(parsed.data);
    return res
      .status(201)
      .json({ message: 'Loss created successfully', data: loss });
  } catch (error) {
    console.error('Loss Controller Error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const LossListController = async (req: Request, res: Response) => {
  try {
    const pagination = getPaginationParams(req.query.page, req.query.limit);
    if (!pagination) {
      return res.status(400).json({
        message:
          'Invalid pagination parameters. page must be a positive integer and limit must be between 1 and 100.',
      });
    }

    const result = await LossListService(pagination);
    return res.status(200).json({
      message: 'Losses fetched successfully',
      data: result.data,
      pagination: getPaginationMeta(pagination, result.pagination.total),
    });
  } catch (error) {
    console.error('Loss List Controller Error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const UpdateLossController = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: 'Invalid loss ID' });
    }

    const parsed = LossSchema.partial().safeParse(req.body);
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

    const loss = await UpdateLossService(id, parsed.data);
    if (!loss) return res.status(404).json({ message: 'Loss not found' });

    return res
      .status(200)
      .json({ message: 'Loss updated successfully', data: loss });
  } catch (error) {
    console.error('Update Loss Controller Error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const DeleteLossController = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: 'Invalid loss ID' });
    }

    const loss = await DeleteLossService(id);
    if (!loss) return res.status(404).json({ message: 'Loss not found' });

    return res
      .status(200)
      .json({ message: 'Loss deleted successfully', data: loss });
  } catch (error) {
    console.error('Delete Loss Controller Error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};
