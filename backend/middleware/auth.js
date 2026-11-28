const jwt = require('jsonwebtoken');

/**
 * Authentication Middleware
 * ========================
 * 
 * Verifies JWT token from Authorization header
 * Sets req.user with decoded token data
 * Protects routes from unauthorized access
 * 
 * Flow:
 * 1. Check Authorization header
 * 2. Extract token (Bearer <token>)
 * 3. Verify token with JWT_SECRET
 * 4. Decode and set req.user
 * 5. Call next() to proceed to route
 * 
 * If token is invalid/missing: return 401 Unauthorized
 */

const verifyToken = (req, res, next) => {
  try {
    // Get token from Authorization header
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({
        success: false,
        error: 'No token provided',
        details: 'Authorization header with Bearer token is required'
      });
    }

    // Extract token (format: "Bearer <token>")
    const token = authHeader.split(' ')[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        error: 'Invalid token format',
        details: 'Use format: Authorization: Bearer <token>'
      });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');

    // Set user data in request
    req.user = {
      userId: decoded.userId,
      email: decoded.email
    };

    console.log(`✅ Auth verified for user: ${decoded.email}`);
    next();
  } catch (err) {
    console.error('❌ Auth error:', err.message);

    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        error: 'Token expired',
        details: 'Please login again'
      });
    }

    if (err.name === 'JsonWebTokenError') {
      return res.status(401).json({
        success: false,
        error: 'Invalid token',
        details: 'Token is malformed or invalid'
      });
    }

    res.status(401).json({
      success: false,
      error: 'Authentication failed',
      details: err.message
    });
  }
};

module.exports = { verifyToken };
