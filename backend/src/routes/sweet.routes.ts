// backend/src/routes/sweet.routes.ts

import { Router } from 'express';
import { authenticate, authorizeAdmin } from '../middleware/auth.middleware';
import * as sweetController from '../controllers/sweet.controller';

const router = Router();

// Public/protected sweet routes
router.post('/', authenticate, sweetController.addSweet);
router.get('/', authenticate, sweetController.getSweets);
router.get('/search', authenticate, sweetController.searchSweets);
router.put('/:id', authenticate, sweetController.updateSweet);
router.post('/:id/purchase', authenticate, sweetController.purchaseSweet);
router.delete('/:id', authenticate, authorizeAdmin, sweetController.deleteSweet);
router.post('/:id/restock', authenticate, authorizeAdmin, sweetController.restockSweet);

export default router;
