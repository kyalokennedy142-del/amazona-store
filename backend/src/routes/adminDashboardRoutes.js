// backend/src/routes/adminDashboardRoutes.js
import express from 'express';
import { protect, admin } from '../middleware/authMiddleware.js';
import { getDashboardStats } from '../controllers/adminDashboardController.js';

const router = express.Router();

// GET /api/admin/stats
router.get('/', protect, admin, getDashboardStats);

export default router;