import express from 'express';
import { memberDocumentUpload } from '../config/multer.ts';
import { RegisterController } from '../controller/auth/register.ts';
import { LoginController } from '../controller/auth/login.ts';
import {
  MembersController,
  MembersListController,
  UpdateMemberController,
  DeleteMemberController,
} from '../controller/members/members.ts';
import {
  DeleteSavingController,
  SavingController,
  SavingListController,
  UpdateSavingController,
} from '../controller/saving/saving.ts';
import {
  DeleteLoanController,
  LoanController,
  LoanListController,
  UpdateLoanController,
} from '../controller/loan/loan.ts';

const router = express.Router();

router.post('/register', RegisterController);
router.post('/login', LoginController);

router.get('/members', MembersListController);
router.post('/members', memberDocumentUpload, MembersController);
router.put('/members/:id', memberDocumentUpload, UpdateMemberController);
router.delete('/members/:id', DeleteMemberController);

router.post('/saving', SavingController);
router.get('/saving', SavingListController);
router.put('/saving/:id', UpdateSavingController);
router.delete('/saving/:id', DeleteSavingController);

router.post('/loan', LoanController);
router.get('/loan', LoanListController);
router.put('/loan/:id', UpdateLoanController);
router.delete('/loan/:id', DeleteLoanController);

export default router;
