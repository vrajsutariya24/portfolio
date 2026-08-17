import { useState, useEffect } from 'react';
import './Todo.css';

/**
 * Todo Component
 * Full-stack todo app with CRUD operations
 * Connects to Express backend on port 5001
 */

function Todo() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');

  const API_BASE = 'http://localhost:5001/api';

  // Fetch all todos on mount
  useEffect(() => {
    fetchTodos();
  }, []);

  // Fetch todos from backend
  const fetchTodos = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(`${API_BASE}/todos`);
      
      if (!response.ok) throw new Error('Failed to fetch todos');
      
      const data = await response.json();
      setTodos(data.data);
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
      const response = await fetch(`${API_BASE}/todos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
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
      const response = await fetch(`${API_BASE}/todos/${id}`, {
        method: 'DELETE'
      });

      if (!response.ok) throw new Error('Failed to delete todo');

      setTodos(todos.filter(t => t.id !== id));
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  };

  // Toggle todo completion
  const handleToggleTodo = async (id) => {
    const todo = todos.find(t => t.id === id);
    
    try {
      const response = await fetch(`${API_BASE}/todos/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          completed: !todo.completed
        })
      });

      if (!response.ok) throw new Error('Failed to update todo');

      const data = await response.json();
      setTodos(todos.map(t => t.id === id ? data.data : t));
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  };

  // Start editing
  const handleStartEdit = (todo) => {
    setEditingId(todo.id);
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
      const response = await fetch(`${API_BASE}/todos/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: editTitle.trim(),
          description: editDescription.trim()
        })
      });

      if (!response.ok) throw new Error('Failed to update todo');

      const data = await response.json();
      setTodos(todos.map(t => t.id === id ? data.data : t));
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

  return (
    <div className="todo-container">
      <div className="todo-header">
        <h1>📝 My Todos</h1>
        <p className="todo-subtitle">Stay organized and productive</p>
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
            <div key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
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
                      onClick={() => handleUpdateTodo(todo.id)} 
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
                      onClick={() => handleDeleteTodo(todo.id)} 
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
