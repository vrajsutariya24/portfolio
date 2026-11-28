import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getTasks, createTask, updateTask, deleteTask, authenticate, logout } from '../api'
import './Todo.css'

/**
 * Todo Component (Practical 8)
 * Tasks app using centralized API client
 */

function Todo() {
  const navigate = useNavigate()
  const token = localStorage.getItem('token')

  // Task state
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState('medium')
  const [editingId, setEditingId] = useState(null)
  const [editTitle, setEditTitle] = useState('')
  const [editDescription, setEditDescription] = useState('')
  const [editPriority, setEditPriority] = useState('medium')
  const [operationLoading, setOperationLoading] = useState(null)
  const [deleteConfirmId, setDeleteConfirmId] = useState(null)

  // Auth state for login/register
  const [authMode, setAuthMode] = useState('login')
  const [authEmail, setAuthEmail] = useState('')
  const [authPassword, setAuthPassword] = useState('')
  const [authPassword2, setAuthPassword2] = useState('')
  const [authLoading, setAuthLoading] = useState(false)
  const [authError, setAuthError] = useState('')

  // Check auth and fetch tasks on mount
  useEffect(() => {
    if (!token) {
      setLoading(false)
      return
    }
    fetchTasks()
  }, [token])

  // Fetch all tasks
  const fetchTasks = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await getTasks()
      setTasks(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  // Handle auth
  const handleAuth = async (e) => {
    e.preventDefault()
    if (!authEmail || !authPassword) {
      setAuthError('Email and password required')
      return
    }
    if (authMode === 'register') {
      if (authPassword !== authPassword2) {
        setAuthError('Passwords do not match')
        return
      }
      if (authPassword.length < 6) {
        setAuthError('Password must be at least 6 characters')
        return
      }
    }

    try {
      setAuthLoading(true)
      setAuthError('')
      await authenticate(authEmail, authPassword, authMode === 'register')
      setAuthEmail('')
      setAuthPassword('')
      setAuthPassword2('')
      fetchTasks()
    } catch (err) {
      setAuthError(err.message)
    } finally {
      setAuthLoading(false)
    }
  }

  // Handle logout
  const handleLogout = () => {
    logout()
    setTasks([])
    setTitle('')
    setDescription('')
    setPriority('medium')
  }

  // Create task
  const handleAddTask = async (e) => {
    e.preventDefault()
    if (!title.trim()) {
      setError('Title is required')
      return
    }

    try {
      setOperationLoading('create')
      setError(null)
      const newTask = await createTask(title, description, priority)
      setTasks([newTask, ...tasks])
      setTitle('')
      setDescription('')
      setPriority('medium')
    } catch (err) {
      setError(err.message)
    } finally {
      setOperationLoading(null)
    }
  }

  // Update task
  const handleUpdateTask = async (taskId) => {
    if (!editTitle.trim()) {
      setError('Title is required')
      return
    }

    try {
      setOperationLoading(`edit-${taskId}`)
      setError(null)
      const updated = await updateTask(taskId, {
        title: editTitle,
        description: editDescription,
        priority: editPriority,
      })
      setTasks(tasks.map(t => t._id === taskId ? updated : t))
      setEditingId(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setOperationLoading(null)
    }
  }

  // Delete task
  const handleDeleteTask = async (taskId) => {
    try {
      setOperationLoading(`delete-${taskId}`)
      setError(null)
      await deleteTask(taskId)
      setTasks(tasks.filter(t => t._id !== taskId))
      setDeleteConfirmId(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setOperationLoading(null)
    }
  }

  // Toggle completion
  const handleToggleTask = async (taskId, task) => {
    try {
      setOperationLoading(`toggle-${taskId}`)
      setError(null)
      const updated = await updateTask(taskId, { completed: !task.completed })
      setTasks(tasks.map(t => t._id === taskId ? updated : t))
    } catch (err) {
      setError(err.message)
    } finally {
      setOperationLoading(null)
    }
  }

  // Show login form if not authenticated
  if (!token) {
    return (
      <div className="todo-container">
        <div className="todo-header">
          <h1>🔐 Login or Register</h1>
          <p className="todo-subtitle">Access your tasks</p>
        </div>

        {authError && (
          <div className="error-message">
            ⚠️ {authError}
            <button onClick={() => setAuthError('')} className="close-error">✕</button>
          </div>
        )}

        <form onSubmit={handleAuth} className="todo-form" style={{ maxWidth: '400px', margin: '0 auto' }}>
          <div className="form-group">
            <input
              type="email"
              placeholder="Email"
              value={authEmail}
              onChange={(e) => setAuthEmail(e.target.value)}
              className="input-title"
            />
            <input
              type="password"
              placeholder="Password"
              value={authPassword}
              onChange={(e) => setAuthPassword(e.target.value)}
              className="input-title"
            />
            {authMode === 'register' && (
              <input
                type="password"
                placeholder="Confirm password"
                value={authPassword2}
                onChange={(e) => setAuthPassword2(e.target.value)}
                className="input-title"
              />
            )}
          </div>

          <button type="submit" className="btn btn-add" disabled={authLoading}>
            {authLoading ? '⏳ Loading...' : authMode === 'login' ? '🔓 Login' : '📝 Register'}
          </button>

          <button
            type="button"
            onClick={() => {
              setAuthMode(authMode === 'login' ? 'register' : 'login')
              setAuthError('')
            }}
            className="btn"
            style={{
              width: '100%',
              marginTop: '1rem',
              background: 'rgba(107, 114, 128, 0.2)',
              color: '#d1d5db',
              border: '1px solid #6b7280'
            }}
          >
            {authMode === 'login' ? '📝 Or Register' : '🔓 Or Login'}
          </button>
        </form>
      </div>
    )
  }

  // Show tasks if authenticated
  return (
    <div className="todo-container">
      <div className="todo-header">
        <h1>📝 My Tasks</h1>
        <p className="todo-subtitle">Stay organized and productive</p>
        <button 
          onClick={handleLogout}
          style={{
            marginTop: '1rem',
            padding: '0.5rem 1rem',
            background: 'rgba(220, 38, 38, 0.2)',
            border: '1px solid #dc2626',
            color: '#fca5a5',
            borderRadius: '0.5rem',
            cursor: 'pointer'
          }}
        >
          🚪 Logout
        </button>
      </div>

      {error && (
        <div className="error-message">
          ⚠️ {error}
          <button onClick={() => setError(null)} className="close-error">✕</button>
        </div>
      )}

      {/* Add Task Form */}
      <form onSubmit={handleAddTask} className="todo-form">
        <div className="form-group">
          <input
            type="text"
            placeholder="What needs to be done?"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="input-title"
          />
          <textarea
            placeholder="Add description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="input-description"
            rows="2"
          />
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginTop: '0.5rem' }}>
            <label style={{ color: '#a1a5aa' }}>Priority:</label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="input-title"
              style={{ flex: 1 }}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
        </div>
        <button type="submit" className="btn btn-add" disabled={operationLoading === 'create'}>
          {operationLoading === 'create' ? '⏳ Adding...' : '➕ Add Task'}
        </button>
      </form>

      {/* Loading state */}
      {loading && <div className="loading">⏳ Loading tasks...</div>}

      {/* Tasks List */}
      {!loading && tasks.length > 0 && (
        <div className="todos-list">
          <h2 className="todos-count">Tasks: {tasks.length}</h2>
          
          {tasks.map((task) => (
            <div key={task._id} className={`todo-item ${task.completed ? 'completed' : ''}`}>
              {editingId === task._id ? (
                // Edit mode
                <div className="todo-edit">
                  <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="edit-input"
                  />
                  <textarea
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                    className="edit-textarea"
                    rows="2"
                  />
                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginTop: '0.5rem' }}>
                    <label style={{ color: '#a1a5aa' }}>Priority:</label>
                    <select
                      value={editPriority}
                      onChange={(e) => setEditPriority(e.target.value)}
                      className="edit-input"
                      style={{ flex: 1 }}
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                    </select>
                  </div>
                  <div className="edit-buttons">
                    <button 
                      onClick={() => handleUpdateTask(task._id)} 
                      className="btn btn-save"
                      disabled={operationLoading === `edit-${task._id}`}
                    >
                      {operationLoading === `edit-${task._id}` ? '⏳ Saving...' : '✓ Save'}
                    </button>
                    <button 
                      onClick={() => setEditingId(null)} 
                      className="btn btn-cancel"
                    >
                      ✕ Cancel
                    </button>
                  </div>
                </div>
              ) : deleteConfirmId === task._id ? (
                // Delete confirmation
                <div style={{ padding: '1rem', background: 'rgba(220, 38, 38, 0.1)', borderRadius: '0.5rem' }}>
                  <p style={{ color: '#fca5a5', marginBottom: '1rem' }}>
                    Delete "{task.title}"? This cannot be undone.
                  </p>
                  <div className="edit-buttons">
                    <button 
                      onClick={() => handleDeleteTask(task._id)} 
                      className="btn btn-delete"
                      disabled={operationLoading === `delete-${task._id}`}
                    >
                      {operationLoading === `delete-${task._id}` ? '⏳ Deleting...' : '🗑️ Delete'}
                    </button>
                    <button 
                      onClick={() => setDeleteConfirmId(null)} 
                      className="btn btn-cancel"
                    >
                      ✕ Cancel
                    </button>
                  </div>
                </div>
              ) : (
                // View mode
                <div className="todo-content">
                  <div className="todo-checkbox">
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => handleToggleTask(task._id, task)}
                      className="checkbox"
                    />
                  </div>
                  
                  <div className="todo-info">
                    <h3 className="todo-title">{task.title}</h3>
                    {task.description && (
                      <p className="todo-description">{task.description}</p>
                    )}
                    <span className="todo-date">
                      📅 {new Date(task.createdAt).toLocaleDateString()} • Priority: <strong>{task.priority || 'medium'}</strong>
                    </span>
                  </div>

                  <div className="todo-actions">
                    <button 
                      onClick={() => {
                        setEditingId(task._id)
                        setEditTitle(task.title)
                        setEditDescription(task.description)
                        setEditPriority(task.priority || 'medium')
                      }}
                      className="btn btn-edit"
                      title="Edit"
                    >
                      ✏️ Edit
                    </button>
                    <button 
                      onClick={() => setDeleteConfirmId(task._id)}
                      className="btn btn-delete"
                      title="Delete"
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Empty state */}
      {!loading && tasks.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">📭</div>
          <h2>No tasks yet</h2>
          <p>Add your first task to get started!</p>
        </div>
      )}
    </div>
  )
}

export default Todo
