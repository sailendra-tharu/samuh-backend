import express from 'express';
import { RegisterController } from '../controller/auth/register.ts';
import { LoginController } from '../controller/auth/login.ts';
import {
  MembersController,
  MembersListController,
} from '../controller/members/members.ts';

const router = express.Router();

router.post('/register', RegisterController);
router.post('/login', LoginController);
router.get('/members', MembersListController);
router.post('/members', MembersController);

export default router;
