import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import { createOrder, listMyOrders } from '../controllers/order.controller.js';

const router = Router();

router.post('/', auth, createOrder);
router.get('/mine', auth, listMyOrders);

export default router;
