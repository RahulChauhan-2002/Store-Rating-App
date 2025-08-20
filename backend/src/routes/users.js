import express from 'express';
import { 
  getDashboardStats, 
  getAllUsers, 
  createUser, 
  getUserById, 
  updatePassword,
  getStoreOwnerDashboard 
} from '../controllers/userController.js';
import { authenticateToken } from '../middleware/auth.js';
import { authorize } from '../middleware/rbac.js';

const router = express.Router();

// All routes require authentication
router.use(authenticateToken);

// Admin only routes
router.get('/dashboard/stats', authorize('system_admin'), getDashboardStats);
router.get('/', authorize('system_admin'), getAllUsers);
router.post('/', authorize('system_admin'), createUser);
router.get('/:id', authorize('system_admin'), getUserById);

// Store owner dashboard
router.get('/dashboard/store', authorize('store_owner'), getStoreOwnerDashboard);

// Common routes (all authenticated users)
router.put('/password', updatePassword);

export default router;
