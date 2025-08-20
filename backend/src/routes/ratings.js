import express from 'express';
import { submitRating, getUserRatings } from '../controllers/ratingController.js';
import { authenticateToken } from '../middleware/auth.js';
import { authorize } from '../middleware/rbac.js';

const router = express.Router();

// All routes require authentication
router.use(authenticateToken);

// Submit or update rating - normal users only
router.post('/', authorize('normal_user'), submitRating);

// Get user's ratings - normal users only
router.get('/my-ratings', authorize('normal_user'), getUserRatings);

export default router;
