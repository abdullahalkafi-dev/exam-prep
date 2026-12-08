import { Router } from 'express';
import { requireAuth, requireRole } from '../../middlewares/auth.js';
import { validateRequest } from '../../middlewares/validateRequest.js';
import { subjectController } from './subject.controller.js';
import { createSubjectValidation, updateSubjectValidation } from './subject.validation.js';

const router = Router();

router.get('/', subjectController.getAllSubjects);
router.get('/:slug', subjectController.getSubjectBySlug);

router.post(
  '/',
  requireAuth,
  requireRole('super_admin'),
  validateRequest(createSubjectValidation),
  subjectController.createSubject,
);
router.patch(
  '/:id',
  requireAuth,
  requireRole('super_admin'),
  validateRequest(updateSubjectValidation),
  subjectController.updateSubject,
);
router.delete(
  '/:id',
  requireAuth,
  requireRole('super_admin'),
  subjectController.deleteSubject,
);

export const subjectRouter = router;
