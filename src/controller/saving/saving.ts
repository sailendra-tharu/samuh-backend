import type { Request, Response } from 'express';
import { SavingSchema } from '../../schema/saving/saving.ts';
import {
  SavingService,
  SavingListService,
  UpdateSavingService,
  DeleteSavingService,
} from '../../service/saving/saving.ts';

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
  } catch (error) {
    console.error('Saving Controller Error:', error);

    return res.status(500).json({
      message: 'Internal server error',
    });
  }
};

export const SavingListController = async (_req: Request, res: Response) => {
  try {
    const savings = await SavingListService();

    return res.status(200).json({
      message: 'Savings fetched successfully',
      data: savings,
    });
  } catch (error) {
    console.error('Saving List Controller Error:', error);

    return res.status(500).json({
      message: 'Internal server error',
    });
  }
};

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
  } catch (error) {
    console.error('Update Saving Controller Error:', error);

    return res.status(500).json({
      message: 'Internal server error',
    });
  }
};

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
