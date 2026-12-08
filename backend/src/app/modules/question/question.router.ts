import { Router } from 'express';
import { requireAuth, requireRole } from '../../middlewares/auth.js';
import { validateRequest } from '../../middlewares/validateRequest.js';
import { questionController } from './question.controller.js';
import {
  createQuestionValidation,
  toggleImportantValidation,
  updateQuestionValidation,
} from './question.validation.js';

const router = Router();

router.get('/', questionController.getQuestions);

router.post(
  '/',
  requireAuth,
  requireRole('super_admin'),
  validateRequest(createQuestionValidation),
  questionController.createQuestion,
);
router.patch(
  '/:id',
  requireAuth,
  requireRole('super_admin'),
  validateRequest(updateQuestionValidation),
  questionController.updateQuestion,
);
router.patch(
  '/:id/important',
  requireAuth,
  requireRole('super_admin'),
  validateRequest(toggleImportantValidation),
  questionController.toggleImportant,
);
router.delete(
  '/:id',
  requireAuth,
  requireRole('super_admin'),
  questionController.deleteQuestion,
);

export const questionRouter = router;
