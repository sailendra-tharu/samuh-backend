import express from 'express';
import { RegisterController } from '../controller/auth/register.ts';
import { LoginController } from '../controller/auth/login.ts';
import {
  MembersController,
  MembersListController,
  UpdateMemberController,
  DeleteMemberController,
} from '../controller/members/members.ts';

const router = express.Router();

router.post('/register', RegisterController);
router.post('/login', LoginController);

router.get('/members', MembersListController);
router.post('/members', MembersController);
router.put('/members/:id', UpdateMemberController);
router.delete('/members/:id', DeleteMemberController);

export default router;
