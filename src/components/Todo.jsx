import { useState, useEffect } from 'react';
import './Todo.css';

/**
 * Todo Component
 * Full-stack todo app with CRUD operations + Authentication
 * Connects to Express backend on port 3000
 */

function Todo() {
  // Authentication state
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('token'));
  const [authMode, setAuthMode] = useState('login'); // 'login' or 'register'
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  // Todo state
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiMessage, setAiMessage] = useState('');

  const API_BASE = 'http://localhost:3000/api'; // Backend API
  const MONGODB_API_BASE = 'http://localhost:3000/api'; // Backend API for AI features

  // Fetch all todos on mount
  useEffect(() => {
    if (isAuthenticated) {
      fetchTodos();
    }
  }, [isAuthenticated]);

  // ============ AUTHENTICATION FUNCTIONS ============

  // Handle login/register
  const handleAuth = async (e) => {
    e.preventDefault();
    
    if (!authEmail || !authPassword) {
      setAuthError('Email and password required');
      return;
    }

    try {
      setAuthLoading(true);
      setAuthError('');

      const endpoint = authMode === 'login' ? 'auth/login' : 'auth/register';
      const response = await fetch(`${API_BASE}/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: authEmail,
          password: authPassword
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || `${authMode} failed`);
      }

      // Store token
      localStorage.setItem('token', data.token);
      setIsAuthenticated(true);
      setAuthEmail('');
      setAuthPassword('');
      setAuthError('');
    } catch (err) {
      setAuthError(err.message);
    } finally {
      setAuthLoading(false);
    }
  };

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
    setTodos([]);
    setTitle('');
    setDescription('');
    setError('');
  };

  // ============ TODO FUNCTIONS ============

  // Fetch todos from backend
  const fetchTodos = async () => {
    try {
      setLoading(true);
      setError(null);
      const token = localStorage.getItem('token');
      
      const response = await fetch(`${API_BASE}/tasks`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (!response.ok) throw new Error('Failed to fetch todos');
      
      const data = await response.json();
      setTodos(data.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Create new todo
  const handleAddTodo = async (e) => {
    e.preventDefault();
    
    if (!title.trim()) {
      setError('Title is required');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE}/tasks`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          title: title.trim(),
          description: description.trim(),
          completed: false
        })
      });

      if (!response.ok) throw new Error('Failed to create todo');

      const data = await response.json();
      setTodos([...todos, data.data]);
      setTitle('');
      setDescription('');
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  };

  // Delete todo
  const handleDeleteTodo = async (id) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE}/tasks/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) throw new Error('Failed to delete todo');

      setTodos(todos.filter(t => t._id !== id));
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  };

  // Toggle todo completion
  const handleToggleTodo = async (id) => {
    const todo = todos.find(t => t._id === id);
    
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE}/tasks/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          completed: !todo.completed
        })
      });

      if (!response.ok) throw new Error('Failed to update todo');

      const data = await response.json();
      setTodos(todos.map(t => t._id === id ? data.data : t));
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  };

  // Start editing
  const handleStartEdit = (todo) => {
    setEditingId(todo._id);
    setEditTitle(todo.title);
    setEditDescription(todo.description);
  };

  // Update todo
  const handleUpdateTodo = async (id) => {
    if (!editTitle.trim()) {
      setError('Title is required');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE}/tasks/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          title: editTitle.trim(),
          description: editDescription.trim()
        })
      });

      if (!response.ok) throw new Error('Failed to update todo');

      const data = await response.json();
      setTodos(todos.map(t => t._id === id ? data.data : t));
      setEditingId(null);
      setEditTitle('');
      setEditDescription('');
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  };

  // Cancel editing
  const handleCancelEdit = () => {
    setEditingId(null);
    setEditTitle('');
    setEditDescription('');
  };

  // Generate description using AI (Practical 13)
  const handleGenerateDescription = async () => {
    if (!title.trim()) {
      setError('Please enter a task title first');
      return;
    }

    try {
      setAiLoading(true);
      setAiMessage('🤖 Generating with AI...');

      // Get token from localStorage (if available)
      const token = localStorage.getItem('token');
      
      const response = await fetch(`${MONGODB_API_BASE}/ai/generate-description`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          title: title.trim()
        })
      });

      const data = await response.json();

      if (!response.ok) {
        // Graceful degradation: app continues even if AI fails
        setAiMessage('⚠️ AI currently unavailable. Please write your own description.');
        setError(null);
        return;
      }

      if (data.success && data.description) {
        setDescription(data.description);
        setAiMessage('✅ Description generated! Feel free to edit it.');
        setTimeout(() => setAiMessage(''), 3000);
      } else if (data.fallback) {
        // Graceful fallback
        setAiMessage(`ℹ️ ${data.message}`);
        setTimeout(() => setAiMessage(''), 3000);
      }
    } catch (err) {
      console.error('AI Error:', err);
      // Graceful degradation - app still works
      setAiMessage('⚠️ Could not reach AI service. Continue manually.');
      setTimeout(() => setAiMessage(''), 3000);
    } finally {
      setAiLoading(false);
    }
  };

  // ============ RENDER ============

  // Show login/register form if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="todo-container">
        <div className="todo-header">
          <h1>🔐 Welcome</h1>
          <p className="todo-subtitle">Login or register to manage your tasks</p>
        </div>

        {/* Auth Error */}
        {authError && (
          <div className="error-message">
            ⚠️ {authError}
            <button onClick={() => setAuthError('')} className="close-error">✕</button>
          </div>
        )}

        {/* Auth Form */}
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
          </div>

          <button type="submit" className="btn btn-add" disabled={authLoading}>
            {authLoading ? '⏳ Loading...' : authMode === 'login' ? '🔓 Login' : '📝 Register'}
          </button>

          <button
            type="button"
            onClick={() => {
              setAuthMode(authMode === 'login' ? 'register' : 'login');
              setAuthError('');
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
    );
  }

  // Show todos if authenticated
  return (
    <div className="todo-container">
      <div className="todo-header">
        <h1>📝 My Todos</h1>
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

      {/* Error message */}
      {error && (
        <div className="error-message">
          ⚠️ {error}
          <button onClick={() => setError(null)} className="close-error">✕</button>
        </div>
      )}

      {/* Add Todo Form */}
      <form onSubmit={handleAddTodo} className="todo-form">
        <div className="form-group">
          <input
            type="text"
            placeholder="What needs to be done?"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="input-title"
          />
          <div className="ai-button-container">
            <button 
              type="button"
              onClick={handleGenerateDescription}
              disabled={aiLoading || !title.trim()}
              className="btn btn-ai"
              title="Generate description with AI (Practical 13)"
            >
              {aiLoading ? '⏳ Generating...' : '🤖 AI Generate'}
            </button>
          </div>
          {aiMessage && (
            <div className="ai-message">
              {aiMessage}
            </div>
          )}
          <textarea
            placeholder="Add description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="input-description"
            rows="2"
          />
        </div>
        <button type="submit" className="btn btn-add">
          ➕ Add Todo
        </button>
      </form>

      {/* Loading state */}
      {loading && <div className="loading">⏳ Loading todos...</div>}

      {/* Todos List */}
      {!loading && todos.length > 0 && (
        <div className="todos-list">
          <h2 className="todos-count">Tasks: {todos.length}</h2>
          
          {todos.map((todo) => (
            <div key={todo._id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
              {editingId === todo.id ? (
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
                  <div className="edit-buttons">
                    <button 
                      onClick={() => handleUpdateTodo(todo._id)} 
                      className="btn btn-save"
                    >
                      ✓ Save
                    </button>
                    <button 
                      onClick={handleCancelEdit} 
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
                      checked={todo.completed}
                      onChange={() => handleToggleTodo(todo.id)}
                      className="checkbox"
                    />
                  </div>
                  
                  <div className="todo-info">
                    <h3 className="todo-title">{todo.title}</h3>
                    {todo.description && (
                      <p className="todo-description">{todo.description}</p>
                    )}
                    <span className="todo-date">
                      📅 {new Date(todo.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                  <div className="todo-actions">
                    <button 
                      onClick={() => handleStartEdit(todo)} 
                      className="btn btn-edit"
                      title="Edit"
                    >
                      ✏️ Edit
                    </button>
                    <button 
                      onClick={() => handleDeleteTodo(todo._id)} 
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
      {!loading && todos.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">📭</div>
          <h2>No todos yet</h2>
          <p>Add your first todo to get started!</p>
        </div>
      )}
    </div>
  );
}

export default Todo;
