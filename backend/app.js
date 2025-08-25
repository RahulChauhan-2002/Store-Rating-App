import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import pool from './src/config/database.js'; 

dotenv.config();

const app = express();

// CORS Configuration - UPDATED
const allowedOrigins = [
  process.env.CORS_ORIGIN,  // 'http://localhost:5173'
  'http://localhost:3000',  // fallback if needed
];

const corsOptions = {
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps, Postman)
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.includes(origin)) {
      return callback(null, origin);
    } else {
      const msg = 'The CORS policy for this site does not allow access from the specified Origin.';
      return callback(new Error(msg), false);
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  optionsSuccessStatus: 200 // Some legacy browsers choke on 204
};

// CORS middleware - MUST be before other middleware
app.use(cors(corsOptions));
// app.options('*', cors(corsOptions)); // Enable preflight OPTIONS requests

// Other middleware (AFTER CORS)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser(process.env.COOKIE_SECRET));

// Routes
import authRoutes from './src/routes/auth.js';
import userRoutes from './src/routes/users.js';
import storeRoutes from './src/routes/stores.js';
import ratingRoutes from './src/routes/ratings.js';

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/stores', storeRoutes);
app.use('/api/ratings', ratingRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Database health check
app.get('/api/db-health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'Database Connected', timestamp: new Date().toISOString() });
  } catch (error) {
    res.status(500).json({ status: 'Database Error', error: error.message });
  }
});

const PORT = process.env.PORT || 5000;

// Test database connection before starting server
const startServer = async () => {
  try {
    // Test database connection
    await pool.query('SELECT NOW()');
    console.log('✅ Database connected successfully');
    
    // Start server
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
      console.log(`📡 Health check: http://localhost:${PORT}/api/health`);
      console.log(`🗄️  DB health: http://localhost:${PORT}/api/db-health`);
    });
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    process.exit(1);
  }
};

startServer();
