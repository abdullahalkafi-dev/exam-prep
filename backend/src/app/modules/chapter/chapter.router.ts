import { Router } from 'express';
import { requireAuth, requireRole } from '../../middlewares/auth.js';
import { validateRequest } from '../../middlewares/validateRequest.js';
import { chapterController } from './chapter.controller.js';
import { createChapterValidation, updateChapterValidation } from './chapter.validation.js';

const router = Router();

router.get('/', chapterController.getChapters);
router.get('/subject/:subjectSlug/:chapterNumber', chapterController.getChapterBySubjectAndNumber);

router.post(
  '/',
  requireAuth,
  requireRole('super_admin'),
  validateRequest(createChapterValidation),
  chapterController.createChapter,
);
router.patch(
  '/:id',
  requireAuth,
  requireRole('super_admin'),
  validateRequest(updateChapterValidation),
  chapterController.updateChapter,
);
router.delete(
  '/:id',
  requireAuth,
  requireRole('super_admin'),
  chapterController.deleteChapter,
);

export const chapterRouter = router;
