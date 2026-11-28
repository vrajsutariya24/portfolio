/**
 * Central API Client (Practical 8)
 * Handles all API calls with authentication and error handling
 */

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

/**
 * Make an authenticated API call
 * @param {string} endpoint - API endpoint (e.g., '/tasks', '/auth/login')
 * @param {object} options - Fetch options (method, body, etc.)
 * @returns {Promise} Response data
 */
export async function apiCall(endpoint, options = {}) {
  const url = `${BASE_URL}${endpoint}`
  const token = localStorage.getItem('token')

  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  try {
    const response = await fetch(url, {
      ...options,
      headers,
    })

    // Handle 401 - clear token and redirect to login
       const data = await response.json().catch(() => ({}))

    // 401 on an authenticated request = session expired -> go to login.
    // 401 on the login call itself = wrong credentials -> show the message.
    if (response.status === 401 && !endpoint.startsWith('/api/auth/')) {
      localStorage.removeItem('token')
      window.location.href = '/login'
      throw new Error('Session expired, please log in again')
    }

    if (!response.ok) {
      // Throw clear error message from backend
      const errorMessage = data.error || (Array.isArray(data.details) ? data.details.join(', ') : data.details) || 'Request failed'
      throw new Error(errorMessage)
    }

    return { success: true, data }
  } catch (error) {
    throw new Error(error.message || 'API request failed')
  }
}

/**
 * Login or register user
 */
/**
 * Login or register user.
 * Register returns { id, email } with no token, so we always log in afterwards.
 */
export async function authenticate(email, password, isRegister = false) {
  if (isRegister) {
    await apiCall('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    })
  }

  const response = await apiCall('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  })

const token = response?.data?.token ?? response?.data?.data?.token ?? response?.token
  if (!token) throw new Error('Login failed: no token received')

  localStorage.setItem('token', token)
  return token
}

/**
 * Fetch all tasks
 */
export async function getTasks() {
  const response = await apiCall('/tasks', {
    method: 'GET',
  })
  return response?.data || []
}

/**
 * Create a new task
 */
export async function createTask(title, description = '', priority = 'medium', completed = false) {
  const response = await apiCall('/tasks', {
    method: 'POST',
    body: JSON.stringify({ title, description, priority, completed }),
  })
  return response?.data
}

/**
 * Update a task
 */
export async function updateTask(taskId, updates) {
  const response = await apiCall(`/tasks/${taskId}`, {
    method: 'PUT',
    body: JSON.stringify(updates),
  })
  return response?.data
}

/**
 * Delete a task
 */
export async function deleteTask(taskId) {
  await apiCall(`/tasks/${taskId}`, {
    method: 'DELETE',
  })
}

/**
 * Logout - clear token
 */
export function logout() {
  localStorage.removeItem('token')
}
