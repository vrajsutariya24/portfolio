const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

/**
 * User Schema
 * ============
 * Stores user account information with hashed passwords
 * 
 * Fields:
 * - email (String, unique, required): User's email address
 * - password (String, required): Hashed password (never stored in plaintext)
 * - createdAt (Date, auto): When account was created
 * - updatedAt (Date, auto): When account was last modified
 */

const userSchema = new mongoose.Schema(
  {
    // Email (UNIQUE & REQUIRED)
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: [true, 'Email already exists'],
      lowercase: true,
      trim: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        'Please provide a valid email address'
      ]
    },

    // Password (REQUIRED - Will be hashed)
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters'],
      select: false // Don't return password by default in queries
    },

    // Timestamps
    createdAt: {
      type: Date,
      default: Date.now,
      immutable: true
    },

    updatedAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: false,
    collection: 'users'
  }
);

/**
 * Pre-save middleware
 * Hash password before saving to database
 * Only hash if password is modified/new
 */
userSchema.pre('save', async function () {
  // Only hash if password is new or modified
  if (!this.isModified('password')) {
    return;
  }

  try {
    // Generate salt (rounds = 10)
    const salt = await bcrypt.genSalt(10);
    
    // Hash password
    this.password = await bcrypt.hash(this.password, salt);
    
    // Update timestamp
    this.updatedAt = Date.now();
  } catch (err) {
    throw err;
  }
});

/**
 * Method to compare plaintext password with hashed password
 * Used during login to verify password
 * 
 * Usage: const isMatch = await user.comparePassword(plainPassword);
 */
userSchema.methods.comparePassword = async function (plainPassword) {
  return await bcrypt.compare(plainPassword, this.password);
};

/**
 * Create and export User model
 */
module.exports = mongoose.model('User', userSchema);
