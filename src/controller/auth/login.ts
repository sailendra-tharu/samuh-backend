import type { Request, Response } from 'express';
import { LoginSchema } from '../../schema/auth/auth.ts';
import { LoginService } from '../../service/auth/login.ts';
import { generateToken } from '../../utils/token.ts';

export const LoginController = async (req: Request, res: Response) => {
  const validationResult = LoginSchema.safeParse(req.body);
  if (!validationResult.success) {
    return res.status(400).json({
      message: 'Invalid input data',
      errors: validationResult.error.issues,
    });
  }

  try {
    const user = await LoginService(validationResult.data);
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = generateToken(String(user.id));
    return res.status(200).json({ message: 'Login successful', token, user });
  } catch {
    return res.status(500).json({ message: 'Internal server error' });
  }
};
