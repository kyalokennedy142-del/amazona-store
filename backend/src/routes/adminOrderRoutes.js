// backend/src/routes/adminOrderRoutes.js
import express from 'express';
import { protect, admin } from '../middleware/authMiddleware.js';
import {
  getAllOrders,
  getOrderById,
  updateOrderToDelivered,
} from '../controllers/orderController.js';

const router = express.Router();

// @route   GET /api/admin/orders
// @desc    Get all orders (admin only)
// @access  Private/Admin
router.get('/', protect, admin, getAllOrders);

// @route   GET /api/admin/orders/:id
// @desc    Get order by ID (admin only)
// @access  Private/Admin
router.get('/:id', protect, admin, getOrderById);

// @route   PUT /api/admin/orders/:id/deliver
// @desc    Update order to delivered (admin only)
// @access  Private/Admin
router.put('/:id/deliver', protect, admin, updateOrderToDelivered);

export default router;