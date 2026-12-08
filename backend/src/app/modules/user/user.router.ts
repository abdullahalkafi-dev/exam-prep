import { Router } from 'express';
import { requireAuth, requireRole } from '../../middlewares/auth.js';
import { validateRequest } from '../../middlewares/validateRequest.js';
import { userController } from './user.controller.js';
import { createUserValidation, deleteUserValidation } from './user.validation.js';

const router = Router();

router.use(requireAuth, requireRole('super_admin'));

router.get('/', userController.getAllUsers);
router.post('/', validateRequest(createUserValidation), userController.createUser);
router.delete('/:id', validateRequest(deleteUserValidation), userController.deleteUser);

export const userRouter = router;
