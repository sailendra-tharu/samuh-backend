import express from 'express';
import { RegisterController } from '../controller/auth/register.ts';
import { LoginController } from '../controller/auth/login.ts';

const router = express.Router();

router.post('/register', RegisterController);
router.post('/login', LoginController);

export default router;
