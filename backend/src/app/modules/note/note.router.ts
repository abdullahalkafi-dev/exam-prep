import { Router } from 'express';
import { requireAuth, requireRole } from '../../middlewares/auth.js';
import { validateRequest } from '../../middlewares/validateRequest.js';
import { noteController } from './note.controller.js';
import { createNoteValidation, updateNoteValidation } from './note.validation.js';

const router = Router();

router.get('/', noteController.getNotes);

router.post(
  '/',
  requireAuth,
  requireRole('super_admin'),
  validateRequest(createNoteValidation),
  noteController.createNote,
);
router.patch(
  '/:id',
  requireAuth,
  requireRole('super_admin'),
  validateRequest(updateNoteValidation),
  noteController.updateNote,
);
router.delete(
  '/:id',
  requireAuth,
  requireRole('super_admin'),
  noteController.deleteNote,
);

export const noteRouter = router;
