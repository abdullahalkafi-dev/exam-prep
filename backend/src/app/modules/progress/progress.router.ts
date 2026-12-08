import { Router } from 'express';
import { requireAuth } from '../../middlewares/auth.js';
import { validateRequest } from '../../middlewares/validateRequest.js';
import { progressController } from './progress.controller.js';
import { upsertProgressValidation } from './progress.validation.js';

const router = Router();

router.use(requireAuth);

router.get('/', progressController.getMyProgress);
router.put(
  '/:questionId',
  validateRequest(upsertProgressValidation),
  progressController.upsertProgress,
);

export const progressRouter = router;
