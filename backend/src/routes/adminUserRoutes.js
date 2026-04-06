// backend/src/routes/adminUserRoutes.js
import express from 'express';
import { protect, admin } from '../middleware/authMiddleware.js';
import { getAllUsers, deleteUser, updateUserRole } from '../controllers/userController.js';

const router = express.Router();

router.get('/', protect, admin, getAllUsers);
router.delete('/:id', protect, admin, deleteUser);
router.put('/:id', protect, admin, updateUserRole);

export default router;