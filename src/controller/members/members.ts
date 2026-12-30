import type { Request, Response } from 'express';
import { MembersSchema } from '../../schema/members/members.ts';
import {
  DeleteMemberService,
  MembersListService,
  MembersService,
  UpdateMemberService,
} from '../../service/members/members.ts';
import {
  getPaginationMeta,
  getPaginationParams,
} from '../../utils/pagination.ts';

export const MembersController = async (req: Request, res: Response) => {
  try {
    const validationResult = MembersSchema.safeParse(req.body);

    if (!validationResult.success) {
      return res.status(400).json({
        message: 'Invalid Input data',
        errors: validationResult.error.flatten().fieldErrors,
      });
    }

    const members = await MembersService(validationResult.data);

    return res.status(201).json({
      message: 'Member created successfully',
      data: members,
    });
  } catch (error) {
    console.error('Members Controller Error:', error);

    return res.status(500).json({
      message: 'Internal server error',
    });
  }
};

export const MembersListController = async (req: Request, res: Response) => {
  try {
    const pagination = getPaginationParams(req.query.page, req.query.limit);
    if (!pagination) {
      return res.status(400).json({
        message:
          'Invalid pagination parameters. page must be a positive integer and limit must be between 1 and 100.',
      });
    }

    const result = await MembersListService(pagination);

    return res.status(200).json({
      message: 'Members fetched successfully',
      data: result.data,
      pagination: getPaginationMeta(pagination, result.pagination.total),
    });
  } catch (error) {
    console.error('Members List Controller Error:', error);

    return res.status(500).json({
      message: 'Internal server error',
    });
  }
};

export const UpdateMemberController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const validationResult = MembersSchema.safeParse(req.body);

    if (!validationResult.success) {
      return res.status(400).json({
        message: 'Validation failed',
        errors: validationResult.error.flatten().fieldErrors,
      });
    }

    const member = await UpdateMemberService(Number(id), validationResult.data);

    if (!member) {
      return res.status(404).json({
        message: 'Member not found',
      });
    }

    return res.status(200).json({
      message: 'Member updated successfully',
      member,
    });
  } catch (error) {
    console.error('Update Member Controller Error:', error);

    return res.status(500).json({
      message: 'Internal server error',
    });
  }
};

export const DeleteMemberController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const result = await DeleteMemberService(Number(id));

    if (!result) {
      return res.status(404).json({
        message: 'Member not found',
      });
    }

    return res.status(200).json({
      message: 'Member deleted successfully',
    });
  } catch (error) {
    console.error('Delete Member Controller Error:', error);

    return res.status(500).json({
      message: 'Internal server error',
    });
  }
};
