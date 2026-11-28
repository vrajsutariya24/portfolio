const mongoose = require('mongoose');

/**
 * Task Schema
 * ============
 * Defines the structure and validation rules for tasks in MongoDB
 * 
 * Fields:
 * - title (String, required): Task name/title - cannot be empty
 * - description (String, optional): Detailed description of the task
 * - completed (Boolean, default false): Tracks if task is done
 * - createdAt (Date, auto): When task was created
 * - updatedAt (Date, auto): When task was last modified
 */

const taskSchema = new mongoose.Schema(
  {
    // Field 0: User ID (REQUIRED) - Link to User who owns this task
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
      index: true // Index for faster queries
    },

    // Field 1: Title (REQUIRED)
    title: {
      type: String,
      required: [true, 'Title is required'], // Error message if missing
      minlength: [1, 'Title cannot be empty'],
      maxlength: [500, 'Title cannot exceed 500 characters'],
      trim: true // Remove leading/trailing whitespace
    },

    // Field 2: Description (OPTIONAL)
    description: {
      type: String,
      default: '',
      maxlength: [2000, 'Description cannot exceed 2000 characters'],
      trim: true
    },

    // Field 3: Completed Status (DEFAULT FALSE)
    completed: {
      type: Boolean,
      default: false
    },

    // Field 4: Created Timestamp (AUTO)
    createdAt: {
      type: Date,
      default: Date.now,
      immutable: true // Cannot be changed after creation
    },

    // Field 5: Updated Timestamp (AUTO)
    updatedAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: false, // We're managing timestamps manually
    collection: 'tasks' // Collection name in MongoDB
  }
);

/**
 * Pre-save middleware
 * Automatically updates the updatedAt timestamp before saving
 */
taskSchema.pre('save', function () {
  this.updatedAt = Date.now();
});

/**
 * Create and export Task model
 * This model can be imported and used in routes for CRUD operations
 * 
 * Usage:
 * const Task = require('./models/Task');
 * const newTask = await Task.create({ title: 'My Task' });
 */
module.exports = mongoose.model('Task', taskSchema);
