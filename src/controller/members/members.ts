import type { Request, Response } from 'express';
import {
  MembersSchema,
  UpdateMembersSchema,
} from '../../schema/members/members.ts';

import {
  CreateMemberService,
  DeleteMemberService,
  GetMembersService,
  UpdateMemberService,
} from '../../service/members/members.ts';

import {
  getPaginationParams,
  formatPaginatedResponse,
} from '../../utils/pagination.ts';

const getMemberDocuments = (req: Request) => {
  const files = req.files as Record<string, Express.Multer.File[]> | undefined;

  const fileUrl = (...keys: string[]) => {
    const file = keys.map((key) => files?.[key]?.[0]).find(Boolean);
    return file ? `/uploads/members/${file.filename}` : undefined;
  };

  return {
    photo_url: fileUrl('photo', 'photo_url'),
    citizenship_front_url: fileUrl(
      'citizenship_front',
      'citizenship_front_url'
    ),
    citizenship_back_url: fileUrl('citizenship_back', 'citizenship_back_url'),
    dob_url: fileUrl('dob_document', 'dob_url'),
  };
};

const parseMemberId = (id: string | string[]) => {
  if (Array.isArray(id)) return null;

  const parsed = Number(id);

  return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : null;
};

// CREATE MEMBER
export const MembersController = async (req: Request, res: Response) => {
  try {
    const validationResult = MembersSchema.safeParse(req.body);

    if (!validationResult.success) {
      return res.status(400).json({
        message: 'Invalid Input data',
        errors: validationResult.error.flatten().fieldErrors,
      });
    }

    const member = await CreateMemberService(
      validationResult.data,
      getMemberDocuments(req)
    );

    return res.status(201).json({
      message: 'Member created successfully',
      data: member,
    });
  } catch (error: any) {
    console.error('Members Controller Error:', error);

    if (error.code === '23505') {
      return res.status(409).json({
        message: 'A member with this email or phone already exists',
      });
    }

    return res.status(500).json({
      message: 'Internal server error',
    });
  }
};

// GET MEMBERS WITH PAGINATION
export const MembersListController = async (req: Request, res: Response) => {
  try {
    // Get page, limit
    const pagination = getPaginationParams(
      req.query as Record<string, unknown>
    );

    // Fetch members
    const { data, totalItems } = await GetMembersService(pagination);

    // Format pagination response
    const response = formatPaginatedResponse(data, totalItems, pagination);

    return res.status(200).json({
      message: 'Members fetched successfully',
      ...response,
    });
  } catch (error) {
    console.error('Members List Controller Error:', error);

    return res.status(500).json({
      message: 'Internal server error',
    });
  }
};

// UPDATE MEMBER
export const UpdateMemberController = async (req: Request, res: Response) => {
  try {
    const id = parseMemberId(req.params.id);

    if (!id) {
      return res.status(400).json({ message: 'Invalid member id' });
    }

    const validationResult = UpdateMembersSchema.safeParse(req.body);

    if (!validationResult.success) {
      return res.status(400).json({
        message: 'Validation failed',
        errors: validationResult.error.flatten().fieldErrors,
      });
    }

    const documents = getMemberDocuments(req);

    if (
      Object.keys(validationResult.data).length === 0 &&
      Object.values(documents).every((url) => url === undefined)
    ) {
      return res.status(400).json({
        message: 'Provide member fields or documents to update',
      });
    }

    const member = await UpdateMemberService(
      id,
      validationResult.data,
      documents
    );

    if (!member) {
      return res.status(404).json({
        message: 'Member not found',
      });
    }

    return res.status(200).json({
      message: 'Member updated successfully',
      member,
    });
  } catch (error: any) {
    console.error('Update Member Controller Error:', error);

    if (error.code === '23505') {
      return res.status(409).json({
        message: 'A member with this email or phone already exists',
      });
    }

    return res.status(500).json({
      message: 'Internal server error',
    });
  }
};

// DELETE MEMBER
export const DeleteMemberController = async (req: Request, res: Response) => {
  try {
    const id = parseMemberId(req.params.id);

    if (!id) {
      return res.status(400).json({ message: 'Invalid member id' });
    }

    const result = await DeleteMemberService(id);

    if (!result) {
      return res.status(404).json({
        message: 'Member not found',
      });
    }

    return res.status(200).json({
      message: 'Member deleted successfully',
    });
  } catch (error: any) {
    console.error('Delete Member Controller Error:', error);

    if (error.code === '23503') {
      return res.status(409).json({
        message:
          'Member cannot be deleted while loan or saving records reference them',
      });
    }

    return res.status(500).json({
      message: 'Internal server error',
    });
  }
};
