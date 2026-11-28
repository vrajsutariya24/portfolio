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
    if (response.status === 401) {
      localStorage.removeItem('token')
      window.location.href = '/login'
      return
    }

    const data = await response.json()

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
export async function authenticate(email, password, isRegister = false) {
  if (isRegister) {
    // After successful register, login with same credentials to get token
    await apiCall('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    })
    const loginResponse = await apiCall('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    })
    if (loginResponse?.data?.token) {
      localStorage.setItem('token', loginResponse.data.token)
      return loginResponse.data.token
    }
    throw new Error('Login after register failed')
  }
  
  const response = await apiCall('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  })
  
  if (response?.data?.token) {
    localStorage.setItem('token', response.data.token)
    return response.data.token
  }
  
  throw new Error('No token received')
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
