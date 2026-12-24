import type { Request, Response } from 'express';
import { RegisterService } from '../../service/auth/register';
import { RegisterSchema } from '../../schema/auth/auth';

export const RegisterController = async (req: Request, res: Response) => {
  try {
    const validationResult = RegisterSchema.safeParse(req.body);
    if (!validationResult.success) {
      return res
        .status(400)
        .json({
          message: 'Invalid input data',
          errors: validationResult.error.issues,
        });
    }
    const result = await RegisterService(validationResult.data);
    res.status(201).json({ message: 'User registered successfully', result });
  } catch (error) {
    if (error instanceof Error) {
      res.status(409).json({ message: error.message });
    }
    res.status(500).json({ message: 'Internal server error', error });
  }
};
