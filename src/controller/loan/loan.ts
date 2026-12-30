import type { Request, Response } from 'express';
import { LoanSchema } from '../../schema/loan/loan.ts';
import {
  getPaginationMeta,
  getPaginationParams,
} from '../../utils/pagination.ts';

import {
  DeleteLoanService,
  LoanByMemberService,
  LoanListService,
  LoanService,
  UpdateLoanService,
} from '../../service/loan/loan.ts';

// CREATE LOAN
export const LoanController = async (req: Request, res: Response) => {
  try {
    const validationResult = LoanSchema.safeParse(req.body);

    if (!validationResult.success) {
      return res.status(400).json({
        message: 'Invalid Input data',
        errors: validationResult.error.flatten().fieldErrors,
      });
    }

    const result = await LoanService(validationResult.data);

    return res.status(201).json({
      message: 'Loan created successfully',
      data: result,
    });
  } catch (error: any) {
    console.error(error);

    if (error.code === '23503') {
      return res.status(400).json({
        message: 'Member does not exist',
      });
    }

    return res.status(500).json({
      message: 'Failed to create loan',
      error: error.message,
    });
  }
};

// GET ALL LOANS
export const LoanListController = async (req: Request, res: Response) => {
  try {
    const pagination = getPaginationParams(req.query.page, req.query.limit);
    if (!pagination) {
      return res.status(400).json({
        message:
          'Invalid pagination parameters. page must be a positive integer and limit must be between 1 and 100.',
      });
    }

    const result = await LoanListService(pagination);

    return res.status(200).json({
      message: 'Loans fetched successfully',
      data: result.data,
      pagination: getPaginationMeta(pagination, result.pagination.total),
    });
  } catch (error: any) {
    return res.status(500).json({
      message: 'Failed to fetch loans',
      error: error.message,
    });
  }
};

// GET LOANS BY MEMBER ID
export const LoanByMemberController = async (req: Request, res: Response) => {
  try {
    const pagination = getPaginationParams(req.query.page, req.query.limit);
    if (!pagination) {
      return res.status(400).json({
        message:
          'Invalid pagination parameters. page must be a positive integer and limit must be between 1 and 100.',
      });
    }

    const member_id = Number(req.params.member_id);

    if (!Number.isInteger(member_id) || member_id <= 0) {
      return res.status(400).json({
        message: 'Invalid member ID',
      });
    }

    const result = await LoanByMemberService(member_id, pagination);

    return res.status(200).json({
      message: 'Member loans fetched successfully',
      data: result.data,
      pagination: getPaginationMeta(pagination, result.pagination.total),
    });
  } catch (error: any) {
    return res.status(500).json({
      message: 'Failed to fetch member loans',
      error: error.message,
    });
  }
};

// UPDATE LOAN
export const UpdateLoanController = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: 'Invalid loan ID',
      });
    }

    const updateSchema = LoanSchema.partial().omit({
      member_id: true,
    });

    const validationResult = updateSchema.safeParse(req.body);

    if (!validationResult.success) {
      return res.status(400).json({
        message: 'Invalid Input data',
        errors: validationResult.error.flatten().fieldErrors,
      });
    }

    const result = await UpdateLoanService(id, validationResult.data);

    if (!result) {
      return res.status(404).json({
        message: 'Loan not found',
      });
    }

    return res.status(200).json({
      message: 'Loan updated successfully',
      data: result,
    });
  } catch (error: any) {
    return res.status(500).json({
      message: 'Failed to update loan',
      error: error.message,
    });
  }
};

// DELETE LOAN
export const DeleteLoanController = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: 'Invalid loan ID',
      });
    }

    const result = await DeleteLoanService(id);

    if (!result) {
      return res.status(404).json({
        message: 'Loan not found',
      });
    }

    return res.status(200).json({
      message: 'Loan deleted successfully',
      data: result,
    });
  } catch (error: any) {
    return res.status(500).json({
      message: 'Failed to delete loan',
      error: error.message,
    });
  }
};
