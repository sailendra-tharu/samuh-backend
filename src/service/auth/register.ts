import { pool } from '../../config/db.ts';
import bcrypt from 'bcrypt';
import type { RegisterInput } from '../../schema/auth/auth.ts';

export const RegisterService = async (data: RegisterInput) => {
  const { name, email, password } = data;

  const existingUser = await pool.query('SELECT * FROM users WHERE email=$1', [
    email,
  ]);

  if (existingUser.rows.length > 0) {
    throw new Error('User already exists');
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const result = await pool.query(
    'INSERT INTO users (name,email,password) VALUES ($1,$2,$3) RETURNING id, name, email, created_at',
    [name, email, hashedPassword]
  );
  return result.rows[0];
};
