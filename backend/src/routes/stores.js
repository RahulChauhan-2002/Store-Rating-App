import express from 'express';
import { getAllStores, createStore } from '../controllers/storeController.js';
import { authenticateToken } from '../middleware/auth.js';
import { authorize } from '../middleware/rbac.js';

const router = express.Router();

// All routes require authentication
router.use(authenticateToken);

// Get all stores - accessible to all authenticated users
router.get('/', getAllStores);

// Create store - admin only
router.post('/', authorize('system_admin'), createStore);

export default router;
