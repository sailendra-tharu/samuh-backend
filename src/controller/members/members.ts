import type { Request, Response } from 'express';
import { MembersSchema } from '../../schema/members/members.ts';
import {
  MembersListService,
  MembersService,
} from '../../service/members/members.ts';

export const MembersListController = async (_req: Request, res: Response) => {
  try {
    const members = await MembersListService();

    return res.status(200).json({
      message: 'Members fetched successfully',
      data: members,
    });
  } catch (error) {
    console.error('Members List Controller Error:', error);

    return res.status(500).json({
      message: 'Internal server error',
    });
  }
};

export const MembersController = async (req: Request, res: Response) => {
  try {
    const validationResult = MembersSchema.safeParse(req.body);

    if (!validationResult.success) {
      return res.status(400).json({
        message: 'Invalid input data',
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
