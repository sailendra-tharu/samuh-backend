import type { Request, Response } from 'express';

import { SavingSchema } from '../../schema/saving/saving.ts';

import {
  SavingService,
  SavingListService,
  UpdateSavingService,
  DeleteSavingService,
} from '../../service/saving/saving.ts';
import {
  getPaginationMeta,
  getPaginationParams,
} from '../../utils/pagination.ts';

// CREATE SAVING
export const SavingController = async (req: Request, res: Response) => {
  try {
    const validationResult = SavingSchema.safeParse(req.body);

    if (!validationResult.success) {
      return res.status(400).json({
        message: 'Invalid Input data',
        errors: validationResult.error.flatten().fieldErrors,
      });
    }

    const saving = await SavingService(validationResult.data);

    return res.status(201).json({
      message: 'Saving created successfully',
      data: saving,
    });
  } catch (error: any) {
    console.error('Saving Controller Error:', error);

    // Foreign key violation: Member does not exist
    if (error.code === '23503') {
      return res.status(400).json({
        message: 'Member does not exist. Please select a valid member.',
      });
    }

    return res.status(500).json({
      message: 'Internal server error',
    });
  }
};

// GET ALL SAVINGS
export const SavingListController = async (req: Request, res: Response) => {
  try {
    const pagination = getPaginationParams(req.query.page, req.query.limit);
    if (!pagination) {
      return res.status(400).json({
        message:
          'Invalid pagination parameters. page must be a positive integer and limit must be between 1 and 100.',
      });
    }

    const result = await SavingListService(pagination);

    return res.status(200).json({
      message: 'Savings fetched successfully',
      data: result.data,
      pagination: getPaginationMeta(pagination, result.pagination.total),
    });
  } catch (error) {
    console.error('Saving List Controller Error:', error);

    return res.status(500).json({
      message: 'Internal server error',
    });
  }
};

// UPDATE SAVING
export const UpdateSavingController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const validationResult = SavingSchema.safeParse(req.body);

    if (!validationResult.success) {
      return res.status(400).json({
        message: 'Validation failed',
        errors: validationResult.error.flatten().fieldErrors,
      });
    }

    const saving = await UpdateSavingService(Number(id), validationResult.data);

    if (!saving) {
      return res.status(404).json({
        message: 'Saving not found',
      });
    }

    return res.status(200).json({
      message: 'Saving updated successfully',
      saving,
    });
  } catch (error: any) {
    console.error('Update Saving Controller Error:', error);

    // Foreign key violation: Member does not exist
    if (error.code === '23503') {
      return res.status(400).json({
        message: 'Member does not exist. Please select a valid member.',
      });
    }

    return res.status(500).json({
      message: 'Internal server error',
    });
  }
};

// DELETE SAVING
export const DeleteSavingController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const result = await DeleteSavingService(Number(id));

    if (!result) {
      return res.status(404).json({
        message: 'Saving not found',
      });
    }

    return res.status(200).json({
      message: 'Saving deleted successfully',
    });
  } catch (error) {
    console.error('Delete Saving Controller Error:', error);

    return res.status(500).json({
      message: 'Internal server error',
    });
  }
};
