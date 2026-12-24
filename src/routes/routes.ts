import express from 'express';
import { RegisterController } from '../controller/auth/register.ts';

const router = express.Router();

router.post('/register', RegisterController);

export default router;
