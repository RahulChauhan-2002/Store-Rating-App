import { UserModel, StoreModel, RatingModel } from '../models/index.js';
// OR you can use the aliases:
// import { User, Store, Rating } from '../models/index.js';
import { validateUser } from '../utils/validation.js';

const getDashboardStats = async (req, res) => {
  try {
    const [userStats, storeStats, ratingStats] = await Promise.all([
      UserModel.getStats(),
      StoreModel.getStats(),
      RatingModel.getStats()
    ]);

    res.json({
      totalUsers: parseInt(userStats.total_users),
      totalStores: parseInt(storeStats.total_stores),
      totalRatings: parseInt(ratingStats.total_ratings),
      userBreakdown: {
        normalUsers: parseInt(userStats.normal_users),
        storeOwners: parseInt(userStats.store_owners),
        adminUsers: parseInt(userStats.admin_users)
      },
      storeStats: {
        averageRating: parseFloat(storeStats.overall_average_rating) || 0,
        ratedStores: parseInt(storeStats.rated_stores)
      },
      ratingBreakdown: {
        fiveStar: parseInt(ratingStats.five_star),
        fourStar: parseInt(ratingStats.four_star),
        threeStar: parseInt(ratingStats.three_star),
        twoStar: parseInt(ratingStats.two_star),
        oneStar: parseInt(ratingStats.one_star),
        averageRating: parseFloat(ratingStats.overall_average) || 0
      }
    });
  } catch (error) {
    console.error('Dashboard stats error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getAllUsers = async (req, res) => {
  try {
    const users = await UserModel.findAll(req.query);
    res.json(users);
  } catch (error) {
    console.error('Get all users error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const createUser = async (req, res) => {
  try {
    const { name, email, address, password, role = 'normal_user' } = req.body;

    // Validate input
    const errors = validateUser({ name, email, address, password });
    if (errors.length > 0) {
      return res.status(400).json({ errors });
    }

    // Validate role
    const validRoles = ['system_admin', 'normal_user', 'store_owner'];
    if (!validRoles.includes(role)) {
      return res.status(400).json({ message: 'Invalid role specified' });
    }

    // Check if user exists
    const existingUser = await UserModel.findByEmail(email);
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Create user
    const user = await UserModel.create({ name, email, address, password, role });

    res.status(201).json({
      message: 'User created successfully',
      user
    });
  } catch (error) {
    console.error('Create user error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await UserModel.findById(id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    console.error('Get user by ID error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const updatePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const userId = req.user.id;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({ message: 'Current password and new password are required' });
    }

    // Validate new password
    const errors = validateUser({ 
      name: 'dummy name that is long enough for validation', 
      email: 'dummy@email.com', 
      password: newPassword 
    });
    if (errors.length > 0) {
      return res.status(400).json({ errors });
    }

    // Get current user with password
    const currentUser = await UserModel.findById(userId);
    if (!currentUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    const fullUser = await UserModel.findByEmail(currentUser.email);

    // Verify current password
    const isValidPassword = await UserModel.verifyPassword(currentPassword, fullUser.password);
    if (!isValidPassword) {
      return res.status(400).json({ message: 'Current password is incorrect' });
    }

    // Update password
    await UserModel.updatePassword(userId, newPassword);

    res.json({ message: 'Password updated successfully' });
  } catch (error) {
    console.error('Update password error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getStoreOwnerDashboard = async (req, res) => {
  try {
    const userId = req.user.id;

    // Get store information
    const store = await StoreModel.findByOwnerId(userId);
    if (!store) {
      return res.status(404).json({ message: 'Store not found for this owner' });
    }

    // Get ratings for this store
    const ratings = await RatingModel.findByStoreId(store.id, { sortBy: 'created_at', sortOrder: 'desc' });

    res.json({
      store: {
        id: store.id,
        name: store.name,
        email: store.email,
        address: store.address,
        averageRating: store.average_rating,
        totalRatings: store.total_ratings
      },
      ratings
    });
  } catch (error) {
    console.error('Store owner dashboard error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export {
  getDashboardStats,
  getAllUsers,
  createUser,
  getUserById,
  updatePassword,
  getStoreOwnerDashboard
};
