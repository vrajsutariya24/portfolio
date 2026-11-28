require('dotenv').config();
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const { verifyToken } = require('./middleware/auth');
const cache = require('./cache'); // 🆕 Practical 9: Import cache module
const taskEmitter = require('./events'); // 🆕 Practical 10: Import event emitter
const ai = require('./ai'); // 🆕 Practical 13: Import AI module

const app = express();

// ============ MIDDLEWARE ============

// Body parser middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS middleware - allow requests from frontend
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true
}));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Create API router
const apiRouter = express.Router();

// ============ MONGODB CONNECTION ============

/**
 * Connect to MongoDB using Mongoose
 * Connection string from .env file
 */
mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('✅ MongoDB Connected Successfully');
    console.log(`📍 Database: ${process.env.MONGODB_URI}`);
  })
  .catch(err => {
    console.error('❌ MongoDB Connection Error:', err.message);
    process.exit(1); // Exit if cannot connect to database
  });

// Listen to connection events
const db = mongoose.connection;
db.on('error', (err) => console.error('❌ Database Error:', err));
db.on('disconnected', () => console.warn('⚠️  Database Disconnected'));
db.on('reconnected', () => console.log('✅ Database Reconnected'));

// ============ IMPORT MODELS ============

const Task = require('./models/Task');
const User = require('./models/User');

// ============ MOUNT API ROUTES ============
app.use('/api', apiRouter);

// ============ HELPER FUNCTIONS ============

/**
 * Format task with HATEOAS links
 * Adds hypermedia links for discoverability and loose coupling
 */
function formatTaskWithLinks(task, isCollection = false) {
  const taskObj = task.toObject ? task.toObject() : task;
  
  taskObj._links = {
    self: {
      href: `/tasks/${task._id}`,
      method: 'GET',
      rel: 'self'
    },
    all: {
      href: '/tasks',
      method: 'GET',
      rel: 'all_tasks'
    },
    update: {
      href: `/tasks/${task._id}`,
      method: 'PUT',
      rel: 'update'
    },
    delete: {
      href: `/tasks/${task._id}`,
      method: 'DELETE',
      rel: 'delete'
    },
    markComplete: {
      href: `/tasks/${task._id}`,
      method: 'PUT',
      rel: 'mark_complete',
      body: { completed: true }
    }
  };

  return taskObj;
}

/**
 * Format validation errors from Mongoose
 * Converts Mongoose error object to structured JSON
 */
function formatValidationErrors(err) {
  const errors = {};
  
  if (err.errors) {
    Object.keys(err.errors).forEach(key => {
      errors[key] = err.errors[key].message;
    });
  }
  
  return errors;
}

// ============ CRUD ROUTES ============

/**
 * 🔐 REGISTER - Create new user account
 * Route: POST /api/auth/register
 * Body: { email, password }
 * Returns: User created (201)
 */
apiRouter.post('/auth/register', async (req, res) => {
  try {
    console.log('📥 Registering new user...');
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        validationErrors: {
          email: !email ? 'Email is required' : null,
          password: !password ? 'Password is required' : null
        }
      });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        error: 'User already exists',
        details: `Email ${email} is already registered`
      });
    }

    // Create new user (password will be hashed by pre-save middleware)
    const user = new User({
      email: email.toLowerCase(),
      password
    });

    await user.save();

    // Generate JWT token (expires in 1 hour)
    const token = jwt.sign(
      {
        userId: user._id,
        email: user.email
      },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '1h' }
    );

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: {
        userId: user._id,
        email: user.email,
        token,
        createdAt: user.createdAt
      }
    });

    console.log(`✅ User registered: ${user.email}`);
  } catch (err) {
    console.error('❌ Registration error:', err.message);

    if (err.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        validationErrors: Object.keys(err.errors).reduce((acc, key) => {
          acc[key] = err.errors[key].message;
          return acc;
        }, {})
      });
    }

    res.status(500).json({
      success: false,
      error: 'Registration failed',
      details: err.message
    });
  }
});

/**
 * 🔐 LOGIN - Authenticate user and get JWT token
 * Route: POST /auth/login
 * Body: { email, password }
 * Returns: JWT token with 1 hour expiry (200)
 */
apiRouter.post('/auth/login', async (req, res) => {
  try {
    console.log('📥 User login attempt...');
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        validationErrors: {
          email: !email ? 'Email is required' : null,
          password: !password ? 'Password is required' : null
        }
      });
    }

    // Find user (include password since it's normally excluded)
    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');

    if (!user) {
      return res.status(401).json({
        success: false,
        error: 'Authentication failed',
        details: 'Invalid email or password'
      });
    }

    // Compare passwords
    const isPasswordMatch = await user.comparePassword(password);

    if (!isPasswordMatch) {
      return res.status(401).json({
        success: false,
        error: 'Authentication failed',
        details: 'Invalid email or password'
      });
    }

    // Generate JWT token (expires in 1 hour)
    const token = jwt.sign(
      {
        userId: user._id,
        email: user.email
      },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '1h' }
    );

    res.status(200).json({
      success: true,
      message: 'Login successful',
      data: {
        userId: user._id,
        email: user.email,
        token
      },
      _links: {
        getTasks: { href: '/tasks', method: 'GET' },
        createTask: { href: '/tasks', method: 'POST' }
      }
    });

    console.log(`✅ User logged in: ${user.email}`);
  } catch (err) {
    console.error('❌ Login error:', err.message);

    res.status(500).json({
      success: false,
      error: 'Login failed',
      details: err.message
    });
  }
});

// ============ CRUD ROUTES ============

/**
 * 1️⃣ GET ALL TASKS (PROTECTED) - WITH CACHING
 * Route: GET /tasks
 * Auth: Required (Bearer token)
 * Returns: Array of all tasks sorted by creation date (newest first)
 * 
 * 🆕 Practical 9: Implements in-memory caching
 * - Check cache first (HIT → return immediately)
 * - On MISS → query DB → store in cache → return
 * - Cache invalidated on write operations
 */
apiRouter.get('/tasks', verifyToken, async (req, res) => {
  try {
    console.log('📥 Fetching all tasks...');
    
    // 🆕 Generate cache key based on user ID
    const cacheKey = `tasks_${req.user.userId}`;
    
    // 🆕 Check cache first
    const cachedTasks = cache.get(cacheKey);
    if (cachedTasks) {
      console.log(`⚡ CACHE HIT for user ${req.user.email}`);
      return res.status(200).json({
        success: true,
        count: cachedTasks.length,
        data: cachedTasks,
        _cache: 'HIT',
        _links: {
          self: { href: '/tasks', method: 'GET', rel: 'self' },
          create: { href: '/tasks', method: 'POST', rel: 'create_task' }
        }
      });
    }
    
    console.log(`💾 CACHE MISS for user ${req.user.email} - querying database`);
    
    // ✅ Filter tasks by current user's ID
    const tasks = await Task.find({ userId: req.user.userId })
      .sort({ createdAt: -1 }) // Sort by newest first
      .select('title description completed createdAt updatedAt');

    const formattedTasks = tasks.map(task => formatTaskWithLinks(task));

    // 🆕 Store in cache for 60 seconds (default TTL)
    cache.set(cacheKey, formattedTasks);
    console.log(`✅ Cached ${tasks.length} tasks for user: ${req.user.email}`);

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: formattedTasks,
      _cache: 'MISS',
      _links: {
        self: { href: '/tasks', method: 'GET', rel: 'self' },
        create: { href: '/tasks', method: 'POST', rel: 'create_task' }
      }
    });

    console.log(`✅ Fetched ${tasks.length} tasks for user: ${req.user.email}`);
  } catch (err) {
    console.error('❌ Error fetching tasks:', err.message);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch tasks',
      details: err.message
    });
  }
});

/**
 * 2️⃣ GET SINGLE TASK BY ID (PROTECTED)
 * Route: GET /tasks/:id
 * Auth: Required (Bearer token)
 * Params: id (MongoDB ObjectId)
 * Returns: Single task with HATEOAS links
 */
apiRouter.get('/tasks/:id', verifyToken, async (req, res) => {
  try {
    console.log(`📥 Fetching task with ID: ${req.params.id}`);

    // Validate MongoDB ObjectId format
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid task ID format',
        details: 'ID must be a valid MongoDB ObjectId'
      });
    }

    // ✅ Find task and verify it belongs to current user
    const task = await Task.findOne({
      _id: req.params.id,
      userId: req.user.userId
    });

    if (!task) {
      console.warn(`⚠️  Task not found or unauthorized: ${req.params.id}`);
      return res.status(404).json({
        success: false,
        error: 'Task not found',
        details: `No task exists with ID: ${req.params.id}`
      });
    }

    res.status(200).json({
      success: true,
      data: formatTaskWithLinks(task)
    });

    console.log(`✅ Fetched task: ${task.title}`);
  } catch (err) {
    console.error('❌ Error fetching task:', err.message);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch task',
      details: err.message
    });
  }
});

/**
 * 3️⃣ CREATE NEW TASK (PROTECTED)
 * Route: POST /tasks
 * Auth: Required (Bearer token)
 * Body: { title, description?, completed? }
 * Returns: Created task with ID (201 Created)
 */
apiRouter.post('/tasks', verifyToken, async (req, res) => {
  try {
    console.log('📥 Creating new task...');
    console.log('Request body:', req.body);
    
    const { title, description, completed } = req.body;

    // Create new task instance with userId from authenticated user
    const task = new Task({
      userId: req.user.userId,  // ✅ Add userId from auth middleware
      title,
      description: description || '',
      completed: completed || false
    });

    console.log('Task object created:', task);
    
    // Save to MongoDB
    await task.save();
    
    console.log('Task saved successfully');

    // 🆕 Practical 10: Emit asynchronous task created event
    // This triggers background jobs (notifications, logging, etc.)
    // without blocking the response
    taskEmitter.emitTaskCreated(task, req.user.userId);

    // 🆕 Practical 9: Invalidate cache after write
    const cacheKey = `tasks_${req.user.userId}`;
    cache.del(cacheKey);
    console.log(`🗑️  Invalidated cache for user ${req.user.email}`);

    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data: {
        _id: task._id,
        title: task.title,
        description: task.description,
        completed: task.completed,
        createdAt: task.createdAt,
        updatedAt: task.updatedAt
      }
    });

  } catch (err) {
    console.error('❌ Full error object:', err);
    
    res.status(500).json({
      success: false,
      error: 'Failed to create task',
      details: err.message || 'Unknown error occurred'
    });
  }
});

/**
 * 4️⃣ UPDATE TASK (PROTECTED)
 * Route: PUT /tasks/:id
 * Auth: Required (Bearer token)
 * Params: id (MongoDB ObjectId)
 * Body: { title?, description?, completed? }
 * Returns: Updated task (200 OK)
 * 
 * 🆕 Practical 9: Invalidates cache on write
 */
apiRouter.put('/tasks/:id', verifyToken, async (req, res) => {
  try {
    console.log(`📥 Updating task with ID: ${req.params.id}`);

    // Validate MongoDB ObjectId format
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid task ID format',
        details: 'ID must be a valid MongoDB ObjectId'
      });
    }

    const { title, description, completed } = req.body;

    // Find task by ID
    let task = await Task.findById(req.params.id);

    if (!task) {
      console.warn(`⚠️  Task not found: ${req.params.id}`);
      return res.status(404).json({
        success: false,
        error: 'Task not found',
        details: `No task exists with ID: ${req.params.id}`
      });
    }

    // Update only provided fields
    if (title !== undefined) task.title = title;
    if (description !== undefined) task.description = description;
    if (completed !== undefined) task.completed = completed;

    // Save updated task (validation and pre-save middleware runs)
    await task.save();

    // 🆕 Practical 10: Emit asynchronous task updated event
    const changes = { title, description, completed };
    taskEmitter.emitTaskUpdated(task, req.user.userId, changes);

    // 🆕 Practical 9: Invalidate cache after write
    const cacheKey = `tasks_${req.user.userId}`;
    cache.del(cacheKey);
    console.log(`🗑️  Invalidated cache for user ${req.user.email}`);

    res.status(200).json({
      success: true,
      message: 'Task updated successfully',
      data: formatTaskWithLinks(task),
      _links: {
        self: {
          href: `/tasks/${task._id}`,
          method: 'GET',
          rel: 'self'
        },
        all: {
          href: '/tasks',
          method: 'GET',
          rel: 'all_tasks'
        }
      }
    });

    console.log(`✅ Task updated: ${task.title}`);
  } catch (err) {
    console.error('❌ Error updating task:', err.message);

    // Check if it's a validation error
    if (err.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        validationErrors: formatValidationErrors(err),
        details: 'Please check the updated fields and try again'
      });
    }

    res.status(500).json({
      success: false,
      error: 'Failed to update task',
      details: err.message
    });
  }
});

/**
 * 5️⃣ DELETE TASK (PROTECTED)
 * Route: DELETE /tasks/:id
 * Auth: Required (Bearer token)
 * Params: id (MongoDB ObjectId)
 * Returns: Deleted task (200 OK)
 */
apiRouter.delete('/tasks/:id', verifyToken, async (req, res) => {
  try {
    console.log(`📥 Deleting task with ID: ${req.params.id}`);

    // Validate MongoDB ObjectId format
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid task ID format',
        details: 'ID must be a valid MongoDB ObjectId'
      });
    }

    // Find and delete task
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      console.warn(`⚠️  Task not found: ${req.params.id}`);
      return res.status(404).json({
        success: false,
        error: 'Task not found',
        details: `No task exists with ID: ${req.params.id}`
      });
    }

    // 🆕 Practical 10: Emit asynchronous task deleted event
    taskEmitter.emitTaskDeleted(task._id, task.title, req.user.userId);

    // 🆕 Practical 9: Invalidate cache after write
    const cacheKey = `tasks_${req.user.userId}`;
    cache.del(cacheKey);
    console.log(`🗑️  Invalidated cache for user ${req.user.email}`);

    res.status(200).json({
      success: true,
      message: 'Task deleted successfully',
      data: formatTaskWithLinks(task),
      _links: {
        all: {
          href: '/tasks',
          method: 'GET',
          rel: 'all_tasks'
        },
        create: {
          href: '/tasks',
          method: 'POST',
          rel: 'create_task'
        }
      }
    });

    console.log(`✅ Task deleted: ${task.title}`);
  } catch (err) {
    console.error('❌ Error deleting task:', err.message);
    res.status(500).json({
      success: false,
      error: 'Failed to delete task',
      details: err.message
    });
  }
});

// ============ HEALTH CHECK ENDPOINT ============

/**
 * GET /health
 * Returns: Server and database status
 */
app.get('/health', async (req, res) => {
  try {
    const dbStatus = mongoose.connection.readyState;
    const statusMap = {
      0: 'disconnected',
      1: 'connected',
      2: 'connecting',
      3: 'disconnecting'
    };

    res.status(200).json({
      success: true,
      status: 'Server is running',
      database: statusMap[dbStatus],
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: 'Health check failed',
      details: err.message
    });
  }
});

/**
 * 🆕 Practical 9: Cache Debug Endpoint
 * GET /cache/stats
 * Returns: Cache hit/miss statistics and performance metrics
 */
app.get('/cache/stats', (req, res) => {
  const stats = cache.getStats();
  
  res.status(200).json({
    success: true,
    message: 'Cache statistics',
    _cache_stats: {
      ...stats,
      description: 'Monitor cache performance. HIT = returned from cache. MISS = queried from DB then cached.'
    }
  });
});

/**
 * 🆕 Practical 9: Clear Cache Endpoint
 * DELETE /cache/clear
 * Returns: Confirmation of cache clear
 */
app.delete('/cache/clear', (req, res) => {
  cache.clear();
  cache.resetStats();
  
  res.status(200).json({
    success: true,
    message: 'Cache cleared successfully',
    _cache_stats: cache.getStats()
  });
});

/**
 * 🆕 Practical 10: Event Statistics Endpoint
 * GET /events/stats
 * Returns: Event-driven architecture statistics and event history
 */
app.get('/events/stats', (req, res) => {
  const stats = taskEmitter.getStats();
  
  res.status(200).json({
    success: true,
    message: 'Event statistics',
    _event_stats: stats,
    description: 'Monitor event-driven architecture performance. Each task operation emits events that trigger background jobs.'
  });
});

/**
 * 🆕 Practical 10: Event History Endpoint
 * GET /events/history
 * Query: ?limit=50 (default: 50, max: 100)
 * Returns: Historical log of all events
 */
app.get('/events/history', (req, res) => {
  const limit = Math.min(parseInt(req.query.limit) || 50, 100);
  const history = taskEmitter.getHistory(limit);
  
  res.status(200).json({
    success: true,
    message: 'Event history',
    count: history.length,
    _event_history: history,
    description: 'Complete audit trail of all task events. Each event represents an operation (create, update, delete, complete).'
  });
});

/**
 * 🆕 Practical 10: Clear Event History Endpoint
 * DELETE /events/clear
 * Returns: Confirmation of event history clear
 */
app.delete('/events/clear', (req, res) => {
  taskEmitter.eventHistory = [];
  taskEmitter.resetStats();
  
  res.status(200).json({
    success: true,
    message: 'Event history and statistics cleared successfully',
    _event_stats: taskEmitter.getStats()
  });
});

/**
 * 🆕 Practical 13: AI Integration Endpoints
 * Secure AI-powered features with graceful error handling
 */

/**
 * POST /api/ai/generate-description (PROTECTED)
 * Generate task description using AI
 */
apiRouter.post('/ai/generate-description', verifyToken, async (req, res) => {
  try {
    const { title } = req.body;

    // Validate input
    if (!title) {
      return res.status(400).json({
        success: false,
        error: 'Task title required'
      });
    }

    // Responsible AI: Check for sensitive data
    if (!ai.validateDataSafety({ title })) {
      return res.status(400).json({
        success: false,
        error: 'Contains potentially sensitive information',
        message: 'Please avoid sending sensitive data to AI'
      });
    }

    // Generate description
    const result = await ai.generateTaskDescription(title, req.user.userId);

    // Return response (success or graceful fallback)
    res.status(200).json({
      success: result.success,
      ...result,
      _note: 'AI-generated content. Always review and edit before accepting.'
    });

  } catch (err) {
    console.error('❌ AI generation error:', err.message);
    
    // Graceful degradation: return fallback instead of crashing
    res.status(200).json({
      success: false,
      fallback: true,
      message: 'Could not generate description',
      error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
});

/**
 * POST /api/ai/generate-priority (PROTECTED)
 * Generate task priority using AI
 */
apiRouter.post('/ai/generate-priority', verifyToken, async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title) {
      return res.status(400).json({
        success: false,
        error: 'Task title required'
      });
    }

    // Responsible AI: Check for sensitive data
    if (!ai.validateDataSafety({ title, description })) {
      return res.status(400).json({
        success: false,
        error: 'Contains potentially sensitive information'
      });
    }

    // Generate priority
    const result = await ai.generateTaskPriority(title, description, req.user.userId);

    res.status(200).json({
      success: result.success,
      ...result,
      _note: 'AI suggestion. Use your own judgment for final decision.'
    });

  } catch (err) {
    console.error('❌ Priority generation error:', err.message);
    
    res.status(200).json({
      success: false,
      fallback: true,
      message: 'Could not generate priority'
    });
  }
});

/**
 * GET /api/ai/stats (PROTECTED)
 * Get AI integration statistics
 */
apiRouter.get('/ai/stats', verifyToken, (req, res) => {
  const stats = ai.getAIStats();
  
  res.status(200).json({
    success: true,
    message: 'AI integration statistics',
    _ai_stats: stats
  });
});

// ============ 404 HANDLER ============

app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Route not found',
    details: `${req.method} ${req.url} does not exist`,
    availableRoutes: [
      'GET /tasks',
      'GET /tasks/:id',
      'POST /tasks',
      'PUT /tasks/:id',
      'DELETE /tasks/:id',
      'GET /health'
    ]
  });
});

// ============ GLOBAL ERROR HANDLER ============

app.use((err, req, res) => {
  console.error('❌ Unhandled Error:', err.message);
  res.status(500).json({
    success: false,
    error: 'Internal Server Error',
    details: err.message
  });
});

// ============ START SERVER ============

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════╗
║   🚀 Task Management API (MongoDB)         ║
║   📝 Practical 5 - Backend                 ║
╚════════════════════════════════════════════╝

🌐 Server: http://localhost:${PORT}
📊 Database: MongoDB (Mongoose ODM)
🔗 Connection: ${process.env.MONGODB_URI}

API Endpoints:
  GET    /tasks              → Get all tasks
  GET    /tasks/:id          → Get single task
  POST   /tasks              → Create new task
  PUT    /tasks/:id          → Update task
  DELETE /tasks/:id          → Delete task
  GET    /health             → Health check

📝 Request logging enabled
✅ Ready to accept requests
  `);
});

// Handle graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n⏹️  Shutting down gracefully...');
  await mongoose.connection.close();
  process.exit(0);
});

module.exports = app;
