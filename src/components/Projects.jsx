import { useState, useEffect } from 'react'

/**
 * Projects Component (Practical 6: Task Management)
 * Connects React frontend to MongoDB backend (Practical 5)
 * 
 * Features:
 * - Fetch tasks from http://localhost:3000/tasks
 * - Create new tasks via POST
 * - Update tasks (mark complete) via PUT
 * - Delete tasks via DELETE
 * - Loading and error states for every operation
 * - Data persists in MongoDB
 * - Refresh browser = data still there
 * - Success notifications for all operations
 */

const API_BASE = 'http://localhost:3000'

// Notification Component
function Notification({ message, type, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000)
    return () => clearTimeout(timer)
  }, [onClose])

  const bgColor = type === 'success' ? 'bg-green-500/20 border-green-500/50' : 'bg-red-500/20 border-red-500/50'
  const textColor = type === 'success' ? 'text-green-400' : 'text-red-400'
  const icon = type === 'success' ? '✓' : '⚠'

  return (
    <div className={`fixed top-20 right-4 z-50 ${bgColor} border rounded-lg p-4 ${textColor} font-semibold flex items-center gap-3 animate-pulse shadow-lg`}>
      <span className="text-2xl">{icon}</span>
      <span>{message}</span>
    </div>
  )
}

// Spinner Component
function Spinner() {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
      <p className="mt-4 text-slate-400">Loading tasks...</p>
    </div>
  )
}

// Error Message Component
function ErrorMessage({ error, onDismiss }) {
  return (
    <div className="bg-red-500/10 border border-red-500/50 rounded-xl p-6 mb-6">
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-3">
          <svg className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div>
            <h3 className="text-lg font-bold text-red-400">Error</h3>
            <p className="text-red-300 text-sm mt-1">{error}</p>
          </div>
        </div>
        {onDismiss && (
          <button onClick={onDismiss} className="text-red-400 hover:text-red-300">
            ✕
          </button>
        )}
      </div>
    </div>
  )
}

// Task Form Component
function TaskForm({ onSubmit, loading }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!title.trim()) return
    
    await onSubmit({ title: title.trim(), description: description.trim() })
    setTitle('')
    setDescription('')
  }

  return (
    <form onSubmit={handleSubmit} className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 mb-8">
      <h2 className="text-xl font-bold text-white mb-4">➕ Add New Task</h2>
      
      <div className="space-y-4">
        <input
          type="text"
          placeholder="Task title (required)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-primary-500"
          disabled={loading}
        />
        
        <textarea
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows="2"
          className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-primary-500 resize-none"
          disabled={loading}
        />
        
        <button
          type="submit"
          disabled={loading || !title.trim()}
          className="w-full py-2 bg-primary-600 hover:bg-primary-700 disabled:bg-slate-600 text-white font-semibold rounded-lg transition-colors"
        >
          {loading ? '⏳ Creating...' : '✓ Add Task'}
        </button>
      </div>
    </form>
  )
}

// Task Item Component
function TaskItem({ task, onToggle, onDelete, onEdit, loading }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(task.title)
  const [editDescription, setEditDescription] = useState(task.description)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  const handleSaveEdit = async () => {
    if (!editTitle.trim()) return
    
    await onEdit(task._id, {
      title: editTitle.trim(),
      description: editDescription.trim()
    })
    setIsEditing(false)
  }

  const handleDeleteConfirm = async () => {
    await onDelete(task._id)
    setShowDeleteConfirm(false)
  }

  // Edit Mode
  if (isEditing) {
    return (
      <div className="bg-slate-800/70 border border-slate-600 rounded-xl p-6">
        <h3 className="text-lg font-bold text-white mb-4">✏️ Edit Task</h3>
        
        <div className="space-y-3 mb-4">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            placeholder="Task title"
            className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-primary-500"
            disabled={loading}
          />
          
          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            placeholder="Description"
            rows="2"
            className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-primary-500 resize-none"
            disabled={loading}
          />
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleSaveEdit}
            disabled={loading || !editTitle.trim()}
            className="flex-1 py-2 bg-green-600 hover:bg-green-700 disabled:bg-slate-600 text-white font-semibold rounded-lg transition-colors"
          >
            ✓ Save
          </button>
          <button
            onClick={() => {
              setIsEditing(false)
              setEditTitle(task.title)
              setEditDescription(task.description)
            }}
            disabled={loading}
            className="flex-1 py-2 bg-slate-600 hover:bg-slate-700 disabled:bg-slate-600 text-white font-semibold rounded-lg transition-colors"
          >
            ✕ Cancel
          </button>
        </div>
      </div>
    )
  }

  // Delete Confirmation Modal
  if (showDeleteConfirm) {
    return (
      <div className="bg-red-500/10 border border-red-500/50 rounded-xl p-6">
        <h3 className="text-lg font-bold text-red-400 mb-2">⚠️ Delete Task?</h3>
        <p className="text-slate-300 mb-4">
          Are you sure you want to delete "<strong>{task.title}</strong>"? This action cannot be undone.
        </p>
        
        <div className="flex gap-2">
          <button
            onClick={handleDeleteConfirm}
            disabled={loading}
            className="flex-1 py-2 bg-red-600 hover:bg-red-700 disabled:bg-slate-600 text-white font-semibold rounded-lg transition-colors"
          >
            🗑️ Delete
          </button>
          <button
            onClick={() => setShowDeleteConfirm(false)}
            disabled={loading}
            className="flex-1 py-2 bg-slate-600 hover:bg-slate-700 disabled:bg-slate-600 text-white font-semibold rounded-lg transition-colors"
          >
            ✕ Cancel
          </button>
        </div>
      </div>
    )
  }

  // Normal View
  return (
    <div className={`bg-slate-900/80 backdrop-blur-sm border border-slate-800 rounded-xl p-6 transition-all ${task.completed ? 'opacity-75' : ''}`}>
      <div className="flex items-start gap-4">
        {/* Checkbox */}
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task._id, !task.completed)}
          disabled={loading}
          className="w-6 h-6 mt-1 cursor-pointer accent-primary-500"
        />

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h3 className={`text-lg font-bold ${task.completed ? 'line-through text-slate-500' : 'text-white'}`}>
            {task.title}
          </h3>
          {task.description && (
            <p className="text-slate-400 text-sm mt-1">{task.description}</p>
          )}
          <p className="text-slate-500 text-xs mt-2">
            📅 {new Date(task.createdAt).toLocaleDateString()}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 flex-shrink-0">
          <button
            onClick={() => setIsEditing(true)}
            disabled={loading}
            className="px-3 py-1 bg-blue-500/20 hover:bg-blue-500/30 disabled:bg-slate-600 text-blue-400 rounded-lg text-sm font-medium transition-colors"
            title="Edit"
          >
            ✏️ Edit
          </button>
          <button
            onClick={() => setShowDeleteConfirm(true)}
            disabled={loading}
            className="px-3 py-1 bg-red-500/20 hover:bg-red-500/30 disabled:bg-slate-600 text-red-400 rounded-lg text-sm font-medium transition-colors"
            title="Delete"
          >
            🗑️ Delete
          </button>
        </div>
      </div>
    </div>
  )
}

// Main Projects Component (Renamed to Tasks)
function Projects() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [operationError, setOperationError] = useState(null)
  const [notification, setNotification] = useState(null)

  // Fetch tasks on mount
  useEffect(() => {
    fetchTasks()
  }, [])

  // Fetch all tasks
  const fetchTasks = async () => {
    try {
      setLoading(true)
      setError(null)

      const response = await fetch(`${API_BASE}/tasks`)
      
      if (!response.ok) {
        throw new Error('Failed to fetch tasks. Is the backend running on port 3000?')
      }

      const result = await response.json()
      setTasks(result.data || [])
    } catch (err) {
      setError(err.message)
      console.error('Error fetching tasks:', err)
    } finally {
      setLoading(false)
    }
  }

  // Create new task
  const handleCreateTask = async (taskData) => {
    try {
      setOperationError(null)
      
      const response = await fetch(`${API_BASE}/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(taskData)
      })

      if (!response.ok) {
        throw new Error('Failed to create task')
      }

      const result = await response.json()
      setTasks([result.data, ...tasks])
      setNotification({ type: 'success', message: 'Task added successfully!' })
    } catch (err) {
      setOperationError(err.message)
      console.error('Error creating task:', err)
    }
  }

  // Update task (toggle completed)
  const handleToggleTask = async (taskId, completed) => {
    try {
      setOperationError(null)

      const response = await fetch(`${API_BASE}/tasks/${taskId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed })
      })

      if (!response.ok) {
        throw new Error('Failed to update task')
      }

      const result = await response.json()
      setTasks(tasks.map(t => t._id === taskId ? result.data : t))
      setNotification({ 
        type: 'success', 
        message: completed ? 'Task marked complete!' : 'Task marked incomplete!'
      })
    } catch (err) {
      setOperationError(err.message)
      console.error('Error updating task:', err)
    }
  }

  // Delete task
  const handleDeleteTask = async (taskId) => {
    try {
      setOperationError(null)

      const response = await fetch(`${API_BASE}/tasks/${taskId}`, {
        method: 'DELETE'
      })

      if (!response.ok) {
        throw new Error('Failed to delete task')
      }

      setTasks(tasks.filter(t => t._id !== taskId))
      setNotification({ type: 'success', message: 'Task deleted successfully!' })
    } catch (err) {
      setOperationError(err.message)
      console.error('Error deleting task:', err)
    }
  }

  // Edit task
  const handleEditTask = async (taskId, updatedData) => {
    try {
      setOperationError(null)

      const response = await fetch(`${API_BASE}/tasks/${taskId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedData)
      })

      if (!response.ok) {
        throw new Error('Failed to update task')
      }

      const result = await response.json()
      setTasks(tasks.map(t => t._id === taskId ? result.data : t))
      setNotification({ type: 'success', message: 'Task updated successfully!' })
    } catch (err) {
      setOperationError(err.message)
      console.error('Error updating task:', err)
    }
  }

  return (
    <div className="space-y-8">
      {/* Notification */}
      {notification && (
        <Notification 
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification(null)}
        />
      )}

      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">📝 My Tasks</h1>
        <p className="text-slate-400">
          Manage your tasks with MongoDB persistence. Data syncs automatically!
        </p>
      </div>

      {/* Operation Error */}
      {operationError && (
        <ErrorMessage 
          error={operationError} 
          onDismiss={() => setOperationError(null)}
        />
      )}

      {/* Create Task Form */}
      {!error && <TaskForm onSubmit={handleCreateTask} loading={loading} />}

      {/* Loading State */}
      {loading && <Spinner />}

      {/* Error State */}
      {error && (
        <div>
          <ErrorMessage error={error} />
          <button
            onClick={fetchTasks}
            className="w-full py-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg transition-colors"
          >
            🔄 Retry
          </button>
        </div>
      )}

      {/* Task List */}
      {!loading && !error && tasks.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-white mb-4">
            📋 Tasks ({tasks.length})
          </h2>
          <div className="space-y-3">
            {tasks.map((task) => (
              <TaskItem
                key={task._id}
                task={task}
                onToggle={handleToggleTask}
                onDelete={handleDeleteTask}
                onEdit={handleEditTask}
                loading={loading}
              />
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && tasks.length === 0 && (
        <div className="text-center py-12">
          <p className="text-slate-400 text-lg">📭 No tasks yet</p>
          <p className="text-slate-500 text-sm mt-2">Create your first task to get started!</p>
        </div>
      )}
    </div>
  )
}

export default Projects
