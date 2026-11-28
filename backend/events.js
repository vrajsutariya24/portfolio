/**
 * Event-Driven Architecture - Event Emitter Module
 * Practical 10: Asynchronous Processing with Event-Driven Architecture
 * 
 * Features:
 * - Task lifecycle events (created, updated, deleted, completed)
 * - Asynchronous event handling
 * - Event logging and history
 * - Background job processing
 * - Email notifications (simulated)
 */

const EventEmitter = require('events');

class TaskEventEmitter extends EventEmitter {
  constructor() {
    super();
    this.eventHistory = [];
    this.eventStats = {
      taskCreated: 0,
      taskUpdated: 0,
      taskDeleted: 0,
      taskCompleted: 0,
      taskNotification: 0,
      errors: 0
    };

    // Set max listeners to avoid memory leak warnings
    this.setMaxListeners(20);
  }

  /**
   * Log event to history for auditing
   */
  logEvent(eventType, data, timestamp = new Date()) {
    const logEntry = {
      type: eventType,
      timestamp,
      data: data,
      id: this.eventHistory.length + 1
    };

    this.eventHistory.push(logEntry);
    console.log(`📝 [Event Logged] ${eventType} - ${JSON.stringify(data).substring(0, 50)}...`);

    // Keep only last 1000 events in memory
    if (this.eventHistory.length > 1000) {
      this.eventHistory.shift();
    }

    return logEntry;
  }

  /**
   * Get event history
   */
  getHistory(limit = 50) {
    return this.eventHistory.slice(-limit).reverse();
  }

  /**
   * Get event statistics
   */
  getStats() {
    return {
      ...this.eventStats,
      totalEvents: this.eventHistory.length,
      uptime: new Date()
    };
  }

  /**
   * Reset statistics
   */
  resetStats() {
    this.eventStats = {
      taskCreated: 0,
      taskUpdated: 0,
      taskDeleted: 0,
      taskCompleted: 0,
      taskNotification: 0,
      errors: 0
    };
  }

  /**
   * Emit task created event
   */
  emitTaskCreated(task, userId) {
    const eventData = {
      taskId: task._id,
      title: task.title,
      userId,
      timestamp: new Date()
    };

    this.logEvent('TASK_CREATED', eventData);
    this.eventStats.taskCreated++;
    this.emit('task:created', eventData);
  }

  /**
   * Emit task updated event
   */
  emitTaskUpdated(task, userId, changes) {
    const eventData = {
      taskId: task._id,
      title: task.title,
      userId,
      changes,
      timestamp: new Date()
    };

    this.logEvent('TASK_UPDATED', eventData);
    this.eventStats.taskUpdated++;
    this.emit('task:updated', eventData);
  }

  /**
   * Emit task deleted event
   */
  emitTaskDeleted(taskId, title, userId) {
    const eventData = {
      taskId,
      title,
      userId,
      timestamp: new Date()
    };

    this.logEvent('TASK_DELETED', eventData);
    this.eventStats.taskDeleted++;
    this.emit('task:deleted', eventData);
  }

  /**
   * Emit task completed event
   */
  emitTaskCompleted(task, userId) {
    const eventData = {
      taskId: task._id,
      title: task.title,
      userId,
      completedAt: new Date()
    };

    this.logEvent('TASK_COMPLETED', eventData);
    this.eventStats.taskCompleted++;
    this.emit('task:completed', eventData);
  }

  /**
   * Emit error event
   */
  emitError(errorMessage, context) {
    const eventData = {
      message: errorMessage,
      context,
      timestamp: new Date()
    };

    this.logEvent('ERROR', eventData);
    this.eventStats.errors++;
    this.emit('error:occurred', eventData);
  }
}

// Create singleton instance
const taskEmitter = new TaskEventEmitter();

/**
 * Event Listeners for Asynchronous Processing
 */

// 1️⃣ Task Created Event Listener
taskEmitter.on('task:created', async (eventData) => {
  console.log(`\n🎉 [EVENT HANDLER] Task Created: "${eventData.title}"`);
  
  // Simulate asynchronous background jobs
  try {
    // Job 1: Send notification (simulated)
    await new Promise(resolve => setTimeout(resolve, 100));
    console.log(`   📧 Notification sent to user ${eventData.userId}`);

    // Job 2: Log to audit trail
    await new Promise(resolve => setTimeout(resolve, 50));
    console.log(`   📋 Audit log recorded`);

    // Job 3: Update user stats (simulated)
    await new Promise(resolve => setTimeout(resolve, 50));
    console.log(`   📊 User stats updated`);

    taskEmitter.eventStats.taskNotification++;
  } catch (err) {
    taskEmitter.emitError('Failed to process task:created event', err.message);
  }
});

// 2️⃣ Task Updated Event Listener
taskEmitter.on('task:updated', async (eventData) => {
  console.log(`\n✏️  [EVENT HANDLER] Task Updated: "${eventData.title}"`);
  console.log(`   Changes: ${JSON.stringify(eventData.changes)}`);

  try {
    // Job 1: Send update notification
    await new Promise(resolve => setTimeout(resolve, 75));
    console.log(`   📧 Update notification sent`);

    // Job 2: Archive old version (simulated)
    await new Promise(resolve => setTimeout(resolve, 50));
    console.log(`   🗂️  Previous version archived`);

    taskEmitter.eventStats.taskNotification++;
  } catch (err) {
    taskEmitter.emitError('Failed to process task:updated event', err.message);
  }
});

// 3️⃣ Task Deleted Event Listener
taskEmitter.on('task:deleted', async (eventData) => {
  console.log(`\n🗑️  [EVENT HANDLER] Task Deleted: "${eventData.title}"`);

  try {
    // Job 1: Soft delete notification
    await new Promise(resolve => setTimeout(resolve, 60));
    console.log(`   📧 Deletion notification sent`);

    // Job 2: Schedule hard delete (simulated)
    await new Promise(resolve => setTimeout(resolve, 60));
    console.log(`   ⏰ Hard delete scheduled for 30 days later`);

    taskEmitter.eventStats.taskNotification++;
  } catch (err) {
    taskEmitter.emitError('Failed to process task:deleted event', err.message);
  }
});

// 4️⃣ Task Completed Event Listener
taskEmitter.on('task:completed', async (eventData) => {
  console.log(`\n✅ [EVENT HANDLER] Task Completed: "${eventData.title}"`);

  try {
    // Job 1: Celebration notification
    await new Promise(resolve => setTimeout(resolve, 50));
    console.log(`   🎊 Celebration notification sent`);

    // Job 2: Award points/badges (simulated)
    await new Promise(resolve => setTimeout(resolve, 75));
    console.log(`   🏆 User awarded points`);

    // Job 3: Update completion stats
    await new Promise(resolve => setTimeout(resolve, 50));
    console.log(`   📈 Completion stats updated`);

    taskEmitter.eventStats.taskNotification++;
  } catch (err) {
    taskEmitter.emitError('Failed to process task:completed event', err.message);
  }
});

// 5️⃣ Error Event Listener
taskEmitter.on('error:occurred', (eventData) => {
  console.log(`\n❌ [ERROR HANDLER] Error: ${eventData.message}`);
  console.log(`   Context: ${eventData.context}`);
});

module.exports = taskEmitter;
