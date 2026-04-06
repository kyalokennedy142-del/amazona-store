// backend/src/routes/paymentRoutes.js
import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { verifyPayPalPayment } from '../controllers/paymentController.js';

const router = express.Router();

router.post('/verify-paypal', protect, verifyPayPalPayment);

export default router;