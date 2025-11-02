// backend/src/routes/auth.routes.ts

import { Router } from 'express';
import * as authController from '../controllers/auth.controller';

const router = Router();

// Auth routes: register and login
router.post('/register', authController.register);
router.post('/login', authController.login);

export default router;
