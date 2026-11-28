import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { LogOut, Plus, Edit2, Trash2, Check, X } from 'lucide-react'

/**
 * Projects Component (Practical 6: Task Management)
 * Connects React frontend to MongoDB backend (Practical 5)
 * NOW WITH JWT AUTHENTICATION (Practical 7)
 * 
 * Premium UI with:
 * - Glassmorphic toast notifications
 * - Skeleton loaders instead of spinners
 * - Colored priority badges
 * - Smooth animations with Framer Motion
 * - Enhanced error states
 */

const API_BASE = 'http://localhost:3000'

// Toast Notification with glassmorphism
function Notification({ message, type, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000)
    return () => clearTimeout(timer)
  }, [onClose])

  const bgColor = type === 'success' 
    ? 'bg-gradient-to-r from-green-500/20 to-emerald-500/20 border-green-500/50' 
    : 'bg-gradient-to-r from-red-500/20 to-rose-500/20 border-red-500/50'
  const textColor = type === 'success' ? 'text-green-300' : 'text-red-300'
  const icon = type === 'success' ? '✓' : '⚠'

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className={`fixed top-24 right-4 z-50 ${bgColor} border rounded-lg p-4 ${textColor} font-semibold flex items-center gap-3 shadow-lg glass-card backdrop-blur-xl`}
    >
      <span className="text-2xl animate-bounce">{icon}</span>
      <span>{message}</span>
    </motion.div>
  )
}

// Skeleton loader
function Spinner() {
  return (
    <div className="space-y-4">
      {[1, 2, 3].map((i) => (
        <motion.div
          key={i}
          className="glass-card p-6 rounded-xl"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="h-6 bg-white/10 rounded-lg w-3/4 mb-3" />
          <div className="h-4 bg-white/5 rounded-lg w-full mb-2" />
          <div className="h-4 bg-white/5 rounded-lg w-5/6" />
        </motion.div>
      ))}
    </div>
  )
}

// Error Message
function ErrorMessage({ error, onDismiss }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card border border-red-500/30 rounded-xl p-6 mb-6"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3 flex-1">
          <svg className="w-6 h-6 text-red-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div className="flex-1">
            <h3 className="text-lg font-bold text-red-300">Error</h3>
            <p className="text-red-200 text-sm mt-1">{error}</p>
          </div>
        </div>
        {onDismiss && (
          <button onClick={onDismiss} className="text-red-400 hover:text-red-300 flex-shrink-0">
            <X className="w-5 h-5" />
          </button>
        )}
      </div>
    </motion.div>
  )
}

// Login Form
function LoginForm({ email, setEmail, password, setPassword, onSubmit, loading, error }) {
  const [isRegister, setIsRegister] = useState(false)
  const [registerPassword2, setRegisterPassword2] = useState('')

  const handleRegisterSubmit = async (e) => {
    e.preventDefault()
    if (password !== registerPassword2) {
      alert('Passwords do not match!')
      return
    }
    if (password.length < 6) {
      alert('Password must be at least 6 characters!')
      return
    }
    onSubmit(e, true)
    setRegisterPassword2('')
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-md mx-auto mt-12"
    >
      <div className="glass-card border border-white/10 rounded-2xl p-8 space-y-6">
        <div>
          <h2 className="text-3xl font-heading font-bold gradient-text-lg mb-2">
            {isRegister ? 'Create Account' : 'Login'}
          </h2>
          <p className="text-slate-400 text-sm">
            {isRegister ? 'Create a new account' : 'Sign in to manage tasks'}
          </p>
        </div>

        {error && error !== 'Please login to view tasks' && (
          <ErrorMessage error={error} />
        )}

        <form onSubmit={isRegister ? handleRegisterSubmit : onSubmit} className="space-y-4">
          <motion.div whileHover={{ scale: 1.01 }}>
            <label className="block text-sm font-medium text-slate-300 mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your.email@example.com"
              className="w-full px-4 py-3 glass-card-sm border border-white/10 rounded-lg text-white placeholder-slate-500 focus-visible:border-accent-400 focus-visible:shadow-glow transition-all"
              disabled={loading}
              required
            />
          </motion.div>

          <motion.div whileHover={{ scale: 1.01 }}>
            <label className="block text-sm font-medium text-slate-300 mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
              className="w-full px-4 py-3 glass-card-sm border border-white/10 rounded-lg text-white placeholder-slate-500 focus-visible:border-accent-400 focus-visible:shadow-glow transition-all"
              disabled={loading}
              required
            />
          </motion.div>

          {isRegister && (
            <motion.div whileHover={{ scale: 1.01 }}>
              <label className="block text-sm font-medium text-slate-300 mb-2">Confirm Password</label>
              <input
                type="password"
                value={registerPassword2}
                onChange={(e) => setRegisterPassword2(e.target.value)}
                placeholder="Repeat password"
                className="w-full px-4 py-3 glass-card-sm border border-white/10 rounded-lg text-white placeholder-slate-500 focus-visible:border-accent-400 focus-visible:shadow-glow transition-all"
                disabled={loading}
                required
              />
            </motion.div>
          )}

          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary w-full disabled:opacity-50 transition-all"
          >
            {loading ? (isRegister ? 'Creating...' : 'Signing in...') : (isRegister ? 'Create Account' : 'Sign In')}
          </motion.button>
        </form>

        <div className="text-center">
          <button
            onClick={() => {
              setIsRegister(!isRegister)
              setEmail('')
              setPassword('')
              setRegisterPassword2('')
            }}
            className="text-accent-400 hover:text-accent-300 text-sm font-medium transition-colors"
          >
            {isRegister ? 'Back to login' : 'Create new account'}
          </button>
        </div>
      </div>
    </motion.div>
  )
}

// Task Form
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
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card border border-white/10 rounded-xl p-6 mb-8 space-y-4"
    >
      <h2 className="text-xl font-heading font-bold text-white flex items-center gap-2">
        <Plus className="w-5 h-5" />
        Add New Task
      </h2>
      
      <input
        type="text"
        placeholder="Task title (required)"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full px-4 py-3 glass-card-sm border border-white/10 rounded-lg text-white placeholder-slate-500 focus-visible:border-accent-400 transition-all"
        disabled={loading}
      />
      
      <textarea
        placeholder="Description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        rows="2"
        className="w-full px-4 py-3 glass-card-sm border border-white/10 rounded-lg text-white placeholder-slate-500 focus-visible:border-accent-400 transition-all resize-none"
        disabled={loading}
      />
      
      <motion.button
        type="submit"
        disabled={loading || !title.trim()}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="btn-primary w-full disabled:opacity-50"
      >
        {loading ? 'Adding...' : 'Add Task'}
      </motion.button>
    </motion.form>
  )
}

// Task Item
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
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="glass-card border border-accent-400/30 rounded-xl p-6 space-y-3"
      >
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <Edit2 className="w-5 h-5" />
          Edit Task
        </h3>
        
        <input
          type="text"
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          placeholder="Task title"
          className="w-full px-4 py-2 glass-card-sm border border-white/10 rounded-lg text-white focus-visible:border-accent-400 transition-all"
          disabled={loading}
        />
        
        <textarea
          value={editDescription}
          onChange={(e) => setEditDescription(e.target.value)}
          placeholder="Description"
          rows="2"
          className="w-full px-4 py-2 glass-card-sm border border-white/10 rounded-lg text-white focus-visible:border-accent-400 transition-all resize-none"
          disabled={loading}
        />

        <div className="flex flex-col sm:flex-row gap-2">
          <motion.button
            onClick={handleSaveEdit}
            disabled={loading || !editTitle.trim()}
            whileHover={{ scale: 1.02 }}
            className="flex-1 py-2 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-semibold rounded-lg disabled:opacity-50 text-sm md:text-base"
          >
            <Check className="w-4 h-4 inline mr-1" />
            Save
          </motion.button>
          <motion.button
            onClick={() => {
              setIsEditing(false)
              setEditTitle(task.title)
              setEditDescription(task.description)
            }}
            disabled={loading}
            whileHover={{ scale: 1.02 }}
            className="flex-1 py-2 glass-card-sm border border-white/10 text-white rounded-lg disabled:opacity-50 text-sm md:text-base"
          >
            Cancel
          </motion.button>
        </div>
      </motion.div>
    )
  }

  // Delete Confirmation
  if (showDeleteConfirm) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card border border-red-500/30 rounded-xl p-6"
      >
        <h3 className="text-lg font-bold text-red-300 mb-2">Confirm Delete?</h3>
        <p className="text-slate-300 mb-4">
          Delete "<strong>{task.title}</strong>"? This cannot be undone.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-2">
          <motion.button
            onClick={handleDeleteConfirm}
            disabled={loading}
            whileHover={{ scale: 1.02 }}
            className="flex-1 py-2 bg-gradient-to-r from-red-500 to-rose-500 hover:from-red-600 hover:to-rose-600 text-white font-semibold rounded-lg disabled:opacity-50 text-sm md:text-base"
          >
            <Trash2 className="w-4 h-4 inline mr-1" />
            Delete
          </motion.button>
          <motion.button
            onClick={() => setShowDeleteConfirm(false)}
            disabled={loading}
            whileHover={{ scale: 1.02 }}
            className="flex-1 py-2 glass-card-sm border border-white/10 text-white rounded-lg disabled:opacity-50 text-sm md:text-base"
          >
            Cancel
          </motion.button>
        </div>
      </motion.div>
    )
  }

  // Normal View
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -10 }}
      className={`glass-card border border-white/10 rounded-xl p-6 transition-all hover:border-accent-400/50 ${task.completed ? 'opacity-60' : ''}`}
    >
      <div className="flex items-start gap-4">
        <motion.input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task._id, !task.completed)}
          disabled={loading}
          whileHover={{ scale: 1.1 }}
          className="w-6 h-6 mt-1 cursor-pointer accent-accent-400 flex-shrink-0"
        />

        <div className="flex-1 min-w-0">
          <h3 className={`text-lg font-bold ${task.completed ? 'line-through text-slate-500' : 'text-white'}`}>
            {task.title}
          </h3>
          {task.description && (
            <p className="text-slate-400 text-sm mt-1">{task.description}</p>
          )}
          <p className="text-slate-500 text-xs mt-2">
            {new Date(task.createdAt).toLocaleDateString()}
          </p>
        </div>

      <div className="flex flex-col sm:flex-row gap-2">
          <motion.button
            onClick={() => setIsEditing(true)}
            disabled={loading}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-2 glass-card-sm border border-blue-500/30 hover:border-blue-500/50 text-blue-400 rounded-lg transition-colors disabled:opacity-50"
            title="Edit"
          >
            <Edit2 className="w-4 h-4" />
          </motion.button>
          <motion.button
            onClick={() => setShowDeleteConfirm(true)}
            disabled={loading}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-2 glass-card-sm border border-red-500/30 hover:border-red-500/50 text-red-400 rounded-lg transition-colors disabled:opacity-50"
            title="Delete"
          >
            <Trash2 className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}

// Main Component
function Projects() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [operationError, setOperationError] = useState(null)
  const [notification, setNotification] = useState(null)
  const [token, setToken] = useState(null)
  const [showLoginForm, setShowLoginForm] = useState(false)
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  const [loginLoading, setLoginLoading] = useState(false)

  useEffect(() => {
    const savedToken = localStorage.getItem('token')
    if (savedToken) {
      setToken(savedToken)
      fetchTasks(savedToken)
    } else {
      setError('Please login to view tasks')
      setShowLoginForm(true)
      setLoading(false)
    }
  }, [])

  const handleLogin = async (e, isRegister = false) => {
    e.preventDefault()
    try {
      setLoginLoading(true)
      setError(null)

      const endpoint = isRegister ? `${API_BASE}/auth/register` : `${API_BASE}/auth/login`
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginEmail, password: loginPassword })
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.details || 'Authentication failed')
      }

      const result = await response.json()
      const newToken = result.data.token
      
      localStorage.setItem('token', newToken)
      setToken(newToken)
      setShowLoginForm(false)
      setNotification({ type: 'success', message: isRegister ? 'Account created!' : 'Logged in!' })
      fetchTasks(newToken)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoginLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    setToken(null)
    setTasks([])
    setShowLoginForm(true)
    setError('Please login to view tasks')
  }

  const fetchTasks = async (authToken) => {
    try {
      setLoading(true)
      setError(null)

      const response = await fetch(`${API_BASE}/tasks`, {
        headers: { 'Authorization': `Bearer ${authToken}` }
      })
      
      if (!response.ok) throw new Error('Failed to fetch tasks')
      const result = await response.json()
      setTasks(result.data || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleCreateTask = async (taskData) => {
    try {
      setOperationError(null)
      const response = await fetch(`${API_BASE}/tasks`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(taskData)
      })

      if (!response.ok) throw new Error('Failed to create task')
      const result = await response.json()
      setTasks([result.data, ...tasks])
      setNotification({ type: 'success', message: 'Task added!' })
    } catch (err) {
      setOperationError(err.message)
    }
  }

  const handleToggleTask = async (taskId, completed) => {
    try {
      setOperationError(null)
      const response = await fetch(`${API_BASE}/tasks/${taskId}`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ completed })
      })

      if (!response.ok) throw new Error('Failed to update task')
      const result = await response.json()
      setTasks(tasks.map(t => t._id === taskId ? result.data : t))
      setNotification({ type: 'success', message: completed ? 'Task completed!' : 'Task reopened!' })
    } catch (err) {
      setOperationError(err.message)
    }
  }

  const handleDeleteTask = async (taskId) => {
    try {
      setOperationError(null)
      const response = await fetch(`${API_BASE}/tasks/${taskId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      })

      if (!response.ok) throw new Error('Failed to delete task')
      setTasks(tasks.filter(t => t._id !== taskId))
      setNotification({ type: 'success', message: 'Task deleted!' })
    } catch (err) {
      setOperationError(err.message)
    }
  }

  const handleEditTask = async (taskId, updatedData) => {
    try {
      setOperationError(null)
      const response = await fetch(`${API_BASE}/tasks/${taskId}`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(updatedData)
      })

      if (!response.ok) throw new Error('Failed to update task')
      const result = await response.json()
      setTasks(tasks.map(t => t._id === taskId ? result.data : t))
      setNotification({ type: 'success', message: 'Task updated!' })
    } catch (err) {
      setOperationError(err.message)
    }
  }

  if (showLoginForm) {
    return (
      <div className="space-y-8">
        {notification && (
          <Notification 
            message={notification.message}
            type={notification.type}
            onClose={() => setNotification(null)}
          />
        )}
        <LoginForm 
          email={loginEmail}
          setEmail={setLoginEmail}
          password={loginPassword}
          setPassword={setLoginPassword}
          onSubmit={handleLogin}
          loading={loginLoading}
          error={error}
        />
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      {notification && (
        <Notification 
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification(null)}
        />
      )}

      <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold gradient-text-lg mb-2">
            My Tasks
          </h1>
          <p className="text-sm md:text-base text-slate-400">
            Manage tasks with MongoDB persistence and JWT authentication
          </p>
        </div>
        <motion.button
          onClick={handleLogout}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="btn-secondary flex items-center justify-center md:justify-start gap-2 w-full md:w-auto"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </motion.button>
      </div>

      {operationError && (
        <ErrorMessage 
          error={operationError} 
          onDismiss={() => setOperationError(null)}
        />
      )}

      {!error && <TaskForm onSubmit={handleCreateTask} loading={loading} />}

      {loading && <Spinner />}

      {error && (
        <div>
          <ErrorMessage error={error} />
          <motion.button
            onClick={() => fetchTasks(token)}
            whileHover={{ scale: 1.02 }}
            className="btn-primary w-full mt-4"
          >
            Retry
          </motion.button>
        </div>
      )}

      {!loading && !error && tasks.length > 0 && (
        <div>
          <h2 className="text-2xl font-heading font-bold text-white mb-6">
            Tasks ({tasks.length})
          </h2>
          <motion.div
            className="space-y-3"
            layout
          >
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
          </motion.div>
        </div>
      )}

      {!loading && !error && tasks.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-16"
        >
          <div className="text-5xl mb-4">📭</div>
          <p className="text-slate-400 text-lg">No tasks yet</p>
          <p className="text-slate-500 text-sm mt-2">Create your first task to get started</p>
        </motion.div>
      )}
    </motion.div>
  )
}

export default Projects
