import { StoreModel, UserModel } from '../models/index.js';
import { validateStore } from '../utils/validation.js';

const getAllStores = async (req, res) => {
  try {
    const stores = await StoreModel.findAll(req.query);
    res.json(stores);
  } catch (error) {
    console.error('Get all stores error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const createStore = async (req, res) => {
  try {
    const { name, email, address, ownerId } = req.body;

    // Validate store data
    const errors = validateStore({ name, email, address });
    if (errors.length > 0) {
      return res.status(400).json({ errors });
    }

    if (!ownerId) {
      return res.status(400).json({ message: 'Owner ID is required' });
    }

    // Validate owner exists
    const owner = await UserModel.findById(ownerId);
    if (!owner) {
      return res.status(400).json({ message: 'Owner not found' });
    }

    // Check if owner already has a store
    const existingStore = await StoreModel.findByOwnerId(ownerId);
    if (existingStore) {
      return res.status(400).json({ message: 'User already owns a store' });
    }

    // Create store
    const store = await StoreModel.create({ name, email, address, ownerId });

    res.status(201).json({
      message: 'Store created successfully',
      store
    });
  } catch (error) {
    console.error('Create store error:', error);
    if (error.message.includes('duplicate key')) {
      res.status(400).json({ message: 'Store email already exists' });
    } else {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  }
};

export { getAllStores, createStore };
