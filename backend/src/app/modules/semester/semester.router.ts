import { Router } from 'express';
import { requireAuth, requireRole } from '../../middlewares/auth.js';
import { validateRequest } from '../../middlewares/validateRequest.js';
import { semesterController } from './semester.controller.js';
import { createSemesterValidation, updateSemesterValidation } from './semester.validation.js';

const router = Router();

router.get('/', semesterController.getAllSemesters);
router.get('/:slug', semesterController.getSemesterBySlug);

router.post(
  '/',
  requireAuth,
  requireRole('super_admin'),
  validateRequest(createSemesterValidation),
  semesterController.createSemester,
);
router.patch(
  '/:id',
  requireAuth,
  requireRole('super_admin'),
  validateRequest(updateSemesterValidation),
  semesterController.updateSemester,
);
router.delete(
  '/:id',
  requireAuth,
  requireRole('super_admin'),
  semesterController.deleteSemester,
);

export const semesterRouter = router;
