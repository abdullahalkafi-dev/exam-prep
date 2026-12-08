import { Router } from 'express';
import { optionalAuth } from '../../middlewares/auth.js';
import { validateRequest } from '../../middlewares/validateRequest.js';
import { authController } from './auth.controller.js';
import { loginValidation } from './auth.validation.js';

const router = Router();

router.post('/login', validateRequest(loginValidation), authController.login);
router.post('/logout', authController.logout);
router.get('/me', optionalAuth, authController.getMe);

export const authRouter = router;
