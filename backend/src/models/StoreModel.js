import pool from '../config/database.js';

class StoreModel {
  // Create a new store
  static async create({ name, email, address, ownerId }) {
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      
      // Create store
      const storeResult = await client.query(
        'INSERT INTO stores (name, email, address, owner_id) VALUES ($1, $2, $3, $4) RETURNING *',
        [name, email, address, ownerId]
      );

      // Update user role to store_owner
      await client.query('UPDATE users SET role = $1 WHERE id = $2', ['store_owner', ownerId]);
      
      await client.query('COMMIT');
      return storeResult.rows[0];
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }

  // Find store by ID
  static async findById(id) {
    const result = await pool.query(
      `SELECT s.*, u.name as owner_name, u.email as owner_email, u.address as owner_address
       FROM stores s
       LEFT JOIN users u ON s.owner_id = u.id
       WHERE s.id = $1`,
      [id]
    );
    return result.rows || null;
  }

  // Find store by owner ID
  static async findByOwnerId(ownerId) {
    const result = await pool.query(
      'SELECT * FROM stores WHERE owner_id = $1',
      [ownerId]
    );
    return result.rows || null;
  }

  // Get all stores with filtering and sorting
  static async findAll(filters = {}) {
    const { name, address, sortBy = 'name', sortOrder = 'asc', limit, offset } = filters;
    
    let query = `
      SELECT s.*, u.name as owner_name, u.email as owner_email 
      FROM stores s 
      LEFT JOIN users u ON s.owner_id = u.id 
      WHERE 1=1
    `;
    const queryParams = [];

    if (name) {
      queryParams.push(`%${name}%`);
      query += ` AND s.name ILIKE $${queryParams.length}`;
    }

    if (address) {
      queryParams.push(`%${address}%`);
      query += ` AND s.address ILIKE $${queryParams.length}`;
    }

    const validSortFields = ['name', 'email', 'address', 'average_rating', 'created_at'];
    const validSortOrders = ['asc', 'desc'];

    if (validSortFields.includes(sortBy) && validSortOrders.includes(sortOrder.toLowerCase())) {
      query += ` ORDER BY s.${sortBy} ${sortOrder.toUpperCase()}`;
    } else {
      query += ` ORDER BY s.name ASC`;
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

  // Update store rating
  static async updateRating(storeId) {
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      
      const result = await pool.query(
        'SELECT AVG(rating)::numeric(2,1) as avg_rating, COUNT(*) as total FROM ratings WHERE store_id = $1',
        [storeId]
      );

      await client.query(
        'UPDATE stores SET average_rating = $1, total_ratings = $2, updated_at = CURRENT_TIMESTAMP WHERE id = $3',
        [result.rows[0].avg_rating || 0, result.rows.total, storeId]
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

  // Get store statistics
  static async getStats() {
    const result = await pool.query(`
      SELECT 
        COUNT(*) as total_stores,
        AVG(average_rating) as overall_average_rating,
        COUNT(CASE WHEN average_rating > 0 THEN 1 END) as rated_stores
      FROM stores
    `);
    return result.rows;
  }
}

export default StoreModel;
