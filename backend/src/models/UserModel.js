import pool from '../config/database.js';
import bcrypt from 'bcryptjs';

class UserModel {
  // Create a new user
  static async create({ name, email, address, password, role = 'normal_user' }) {
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      
      const hashedPassword = await bcrypt.hash(password, 12);
      const result = await client.query(
        'INSERT INTO users (name, email, address, password, role) VALUES ($1, $2, $3, $4, $5) RETURNING id, name, email, address, role, created_at',
        [name, email, address, hashedPassword, role]
      );
      
      await client.query('COMMIT');
      return result.rows[0];
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }

  // Find user by email
  static async findByEmail(email) {
    const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    return result.rows[0] || null;
  }

  // Find user by ID
  static async findById(id) {
    const result = await pool.query(
      `SELECT u.id, u.name, u.email, u.address, u.role, u.created_at, u.updated_at,
              CASE WHEN u.role = 'store_owner' THEN s.average_rating ELSE NULL END as store_rating,
              CASE WHEN u.role = 'store_owner' THEN s.name ELSE NULL END as store_name,
              CASE WHEN u.role = 'store_owner' THEN s.id ELSE NULL END as store_id
       FROM users u
       LEFT JOIN stores s ON u.id = s.owner_id
       WHERE u.id = $1`,
      [id]
    );
    return result.rows[0] || null;
  }

  // Get all users with filtering and sorting
  static async findAll(filters = {}) {
    const { name, email, address, role, sortBy = 'name', sortOrder = 'asc', limit, offset } = filters;
    
    let query = `
      SELECT u.id, u.name, u.email, u.address, u.role, u.created_at,
             CASE WHEN u.role = 'store_owner' THEN s.average_rating ELSE NULL END as store_rating,
             CASE WHEN u.role = 'store_owner' THEN s.name ELSE NULL END as store_name
      FROM users u
      LEFT JOIN stores s ON u.id = s.owner_id
      WHERE 1=1
    `;
    const queryParams = [];

    if (name) {
      queryParams.push(`%${name}%`);
      query += ` AND u.name ILIKE $${queryParams.length}`;
    }

    if (email) {
      queryParams.push(`%${email}%`);
      query += ` AND u.email ILIKE $${queryParams.length}`;
    }

    if (address) {
      queryParams.push(`%${address}%`);
      query += ` AND u.address ILIKE $${queryParams.length}`;
    }

    if (role) {
      queryParams.push(role);
      query += ` AND u.role = $${queryParams.length}`;
    }

    const validSortFields = ['name', 'email', 'address', 'role', 'created_at'];
    const validSortOrders = ['asc', 'desc'];

    if (validSortFields.includes(sortBy) && validSortOrders.includes(sortOrder.toLowerCase())) {
      query += ` ORDER BY u.${sortBy} ${sortOrder.toUpperCase()}`;
    } else {
      query += ` ORDER BY u.name ASC`;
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

  // Update user password
  static async updatePassword(userId, newPassword) {
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      
      const hashedPassword = await bcrypt.hash(newPassword, 12);
      const result = await client.query(
        'UPDATE users SET password = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING id',
        [hashedPassword, userId]
      );
      
      await client.query('COMMIT');
      return result.rows[0];
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }

  // Get user statistics
  static async getStats() {
    const result = await pool.query(`
      SELECT 
        COUNT(*) as total_users,
        COUNT(CASE WHEN role = 'normal_user' THEN 1 END) as normal_users,
        COUNT(CASE WHEN role = 'store_owner' THEN 1 END) as store_owners,
        COUNT(CASE WHEN role = 'system_admin' THEN 1 END) as admin_users
      FROM users
    `);
    return result.rows[0];
  }

  // Verify password
  static async verifyPassword(plainPassword, hashedPassword) {
    return await bcrypt.compare(plainPassword, hashedPassword);
  }
}

export default UserModel;
