import { Router } from 'express';
import { requireAuth, requireRole } from '../../middlewares/auth.js';
import { uploadPracticalImages } from '../../middlewares/upload.js';
import { validateRequest } from '../../middlewares/validateRequest.js';
import { practicalController } from './practical.controller.js';
import { createPracticalValidation, updatePracticalValidation } from './practical.validation.js';

const router = Router();

router.get('/', practicalController.getPracticals);
router.get('/:id', practicalController.getPracticalById);

router.post(
  '/',
  requireAuth,
  requireRole('super_admin'),
  uploadPracticalImages.array('images', 20),
  validateRequest(createPracticalValidation),
  practicalController.createPractical,
);

router.post(
  '/:id/images',
  requireAuth,
  requireRole('super_admin'),
  uploadPracticalImages.array('images', 20),
  practicalController.addImagesToPractical,
);

router.patch(
  '/:id',
  requireAuth,
  requireRole('super_admin'),
  validateRequest(updatePracticalValidation),
  practicalController.updatePractical,
);

router.delete(
  '/:id',
  requireAuth,
  requireRole('super_admin'),
  practicalController.deletePractical,
);

router.delete(
  '/:id/images/:filename',
  requireAuth,
  requireRole('super_admin'),
  practicalController.deletePracticalImage,
);

export const practicalRouter = router;
