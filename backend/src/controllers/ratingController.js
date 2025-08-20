import { RatingModel, StoreModel } from '../models/index.js';
import { validateRating } from '../utils/validation.js';

const submitRating = async (req, res) => {
  try {
    const { storeId, rating } = req.body;
    const userId = req.user.id;

    // Validate rating
    const errors = validateRating(rating);
    if (errors.length > 0) {
      return res.status(400).json({ errors });
    }

    if (!storeId) {
      return res.status(400).json({ message: 'Store ID is required' });
    }

    // Check if store exists
    const store = await StoreModel.findById(storeId);
    if (!store) {
      return res.status(404).json({ message: 'Store not found' });
    }

    // Submit/update rating using model
    const ratingResult = await RatingModel.upsert({ userId, storeId, rating });

    // Update store rating
    await StoreModel.updateRating(storeId);

    res.json({
      message: 'Rating submitted successfully',
      rating: ratingResult
    });
  } catch (error) {
    console.error('Submit rating error:', error);
    if (error.message.includes('cannot rate your own store')) {
      res.status(400).json({ message: error.message });
    } else {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  }
};

const getUserRatings = async (req, res) => {
  try {
    const userId = req.user.id;
    const ratings = await RatingModel.findByUserId(userId);
    res.json(ratings);
  } catch (error) {
    console.error('Get user ratings error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export { submitRating, getUserRatings };
