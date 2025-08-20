import pool from '../config/database.js';
import StoreModel from './StoreModel.js';

class RatingModel {
  // Submit or update a rating
  static async upsert({ userId, storeId, rating }) {
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      
      // Check if store exists
      const storeCheck = await client.query('SELECT id, owner_id FROM stores WHERE id = $1', [storeId]);
      if (storeCheck.rows.length === 0) {
        throw new Error('Store not found');
      }

      // Check if user is trying to rate their own store
      if (storeCheck.rows[0].owner_id === userId) {
        throw new Error('You cannot rate your own store');
      }

      // Upsert rating
      const result = await client.query(
        `INSERT INTO ratings (user_id, store_id, rating) 
         VALUES ($1, $2, $3) 
         ON CONFLICT (user_id, store_id) 
         DO UPDATE SET rating = $3, updated_at = CURRENT_TIMESTAMP 
         RETURNING *`,
        [userId, storeId, rating]
      );

      await client.query('COMMIT');
      return result.rows;
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }

  // Get user's ratings
  static async findByUserId(userId, filters = {}) {
    const { sortBy = 'updated_at', sortOrder = 'desc', limit, offset } = filters;
    
    let query = `
      SELECT r.*, s.name as store_name, s.address as store_address 
      FROM ratings r 
      JOIN stores s ON r.store_id = s.id 
      WHERE r.user_id = $1
    `;
    const queryParams = [userId];

    const validSortFields = ['rating', 'created_at', 'updated_at'];
    const validSortOrders = ['asc', 'desc'];

    if (validSortFields.includes(sortBy) && validSortOrders.includes(sortOrder.toLowerCase())) {
      query += ` ORDER BY r.${sortBy} ${sortOrder.toUpperCase()}`;
    } else {
      query += ` ORDER BY r.updated_at DESC`;
    }

    if (limit) {
      queryParams.push(limit);
      query += ` LIMIT $${queryParams.length}`;
    }

    if (offset) {
      queryParams.push(offset);
      query += ` OFFSET $${queryParams.length}`;
    }

    const result = await pool.query(query, queryParams);
    return result.rows;
  }

  // Get ratings for a specific store
  static async findByStoreId(storeId, filters = {}) {
    const { sortBy = 'created_at', sortOrder = 'desc', limit, offset } = filters;
    
    let query = `
      SELECT r.rating, r.created_at, r.updated_at, u.name as user_name, u.email as user_email
      FROM ratings r
      JOIN users u ON r.user_id = u.id
      WHERE r.store_id = $1
    `;
    const queryParams = [storeId];

    const validSortFields = ['rating', 'created_at', 'updated_at'];
    const validSortOrders = ['asc', 'desc'];

    if (validSortFields.includes(sortBy) && validSortOrders.includes(sortOrder.toLowerCase())) {
      query += ` ORDER BY r.${sortBy} ${sortOrder.toUpperCase()}`;
    } else {
      query += ` ORDER BY r.created_at DESC`;
    }

    if (limit) {
      queryParams.push(limit);
      query += ` LIMIT $${queryParams.length}`;
    }

    if (offset) {
      queryParams.push(offset);
      query += ` OFFSET $${queryParams.length}`;
    }

    const result = await pool.query(query, queryParams);
    return result.rows;
  }

  // Get rating statistics
  static async getStats() {
    const result = await pool.query(`
      SELECT 
        COUNT(*) as total_ratings,
        AVG(rating) as overall_average,
        COUNT(CASE WHEN rating = 5 THEN 1 END) as five_star,
        COUNT(CASE WHEN rating = 4 THEN 1 END) as four_star,
        COUNT(CASE WHEN rating = 3 THEN 1 END) as three_star,
        COUNT(CASE WHEN rating = 2 THEN 1 END) as two_star,
        COUNT(CASE WHEN rating = 1 THEN 1 END) as one_star
      FROM ratings
    `);
    return result.rows[0];
  }
}

export default RatingModel;
