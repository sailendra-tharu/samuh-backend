import bcrypt from 'bcrypt';
import { pool } from '../../config/db.ts';
import type { LoginInput } from '../../schema/auth/auth.ts';

export const LoginService = async (data: LoginInput) => {
  const { email, password } = data;

  const result = await pool.query(
    'SELECT id, name, email, password FROM users WHERE email = $1',
    [email]
  );

  const user = result.rows[0];
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return null;
  }

  return {
    id: user.id,
    name: user.name,
    email: user.email,
  };
};
