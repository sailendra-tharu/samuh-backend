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
  DeleteInvestmentController,
  InvestmentController,
  InvestmentListController,
  UpdateInvestmentController,
} from '../controller/investment/investment.ts';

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

router.post('/investment', InvestmentController);
router.get('/investment', InvestmentListController);
router.put('/investment/:id', UpdateInvestmentController);
router.delete('/investment/:id', DeleteInvestmentController);

export default router;
