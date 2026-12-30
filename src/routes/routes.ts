import express from 'express';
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
import { getDashboardController } from '../controller/dashboard/dashboard.ts';
import {
  generateLoanReport,
  generateSavingReport,
} from '../controller/generate/generate.ts';

const router = express.Router();

router.post('/register', RegisterController);
router.post('/login', LoginController);

router.get('/dashboard', getDashboardController);

router.get('/members', MembersListController);
router.post('/members', MembersController);
router.put('/members/:id', UpdateMemberController);
router.delete('/members/:id', DeleteMemberController);

router.post('/saving', SavingController);
router.get('/saving', SavingListController);
router.put('/saving/:id', UpdateSavingController);
router.delete('/saving/:id', DeleteSavingController);

router.post('/loan', LoanController);
router.get('/loan', LoanListController);
router.put('/loan/:id', UpdateLoanController);
router.delete('/loan/:id', DeleteLoanController);

router.get('/generate/saving-report', generateSavingReport);
router.get('/generate/loan-report', generateLoanReport);

export default router;
