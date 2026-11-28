const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const logger = require('./middleware/logger');
const requireJson = require('./middleware/requireJson');
const auth = require('./middleware/auth');
const { notFound, errorHandler } = require('./middleware/errorHandler');
const cache = require('./config/cache');
const { getActivity } = require('./events/bus');

const app = express();

// ============ MIDDLEWARE ============
app.use(helmet());

// ============ CORS CONFIGURATION ============
/**
 * CORS Middleware - Allow requests from approved frontend origins
 * - Reads CLIENT_URL from environment variables
 * - Supports both development (localhost) and production URLs
 * - Allows credentials (cookies, auth headers) for JWT authentication
 * - Explicitly handles preflight OPTIONS requests
 */

// Define allowed origins based on environment
const getAllowedOrigins = () => {
  const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';
  const origins = clientUrl.split(',').map(url => url.trim());
  
  // Always include localhost for development
  const allowedOrigins = [
    'http://localhost:5173',      // Local frontend
    'http://localhost:3000',      // Local backend
    'http://127.0.0.1:5173',      // Loopback
    ...origins                     // From CLIENT_URL env
  ];
  
  // Remove duplicates
  return [...new Set(allowedOrigins)];
};

// CORS middleware configuration
const corsOptions = {
  origin: (origin, callback) => {
    const allowedOrigins = getAllowedOrigins();
    
    // Allow requests with no origin (mobile apps, curl)
    if (!origin) {
      return callback(null, true);
    }
    
    if (allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      console.warn(`❌ CORS blocked request from origin: ${origin}`);
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,              // Allow cookies and auth headers
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: [
    'Content-Type',
    'Authorization',
    'X-Requested-With',
    'Accept',
    'Origin'
  ],
  maxAge: 86400                   // Preflight cache 24 hours
};

// Apply CORS middleware BEFORE routes
app.use(cors(corsOptions));

// Explicitly handle OPTIONS (preflight) requests for all routes
app.options('*', cors(corsOptions));

// ============ OTHER MIDDLEWARE ============
app.use(logger);
app.use(express.json({ limit: '100kb' }));
app.use(requireJson);

app.get('/health', (req, res) => res.status(200).json({ status: 'ok', uptime: process.uptime() }));
app.get('/', (req, res) => res.json({ name: 'Task Manager API', docs: '/health' }));

app.use('/api/auth', require('./routes/auth'));
app.use('/tasks', auth, require('./routes/tasks'));
app.use('/api/tasks', auth, require('./routes/tasks')); // alias
app.use('/api/ai', auth, require('./routes/ai'));
app.get('/api/activity', auth, (req, res) => res.json(getActivity(req.user.id)));
app.get('/api/debug/cache-stats', auth, (req, res) => res.json(cache.stats()));

app.use(notFound);
app.use(errorHandler); // must be last

module.exports = app;
