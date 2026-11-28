import { useState } from 'react'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

/**
 * Login Component (Practical 8: Extracted from Projects)
 * Standalone authentication page for login/register
 * Manages its own state and redirects after successful auth
 */

const API_BASE = 'http://localhost:3000'

// Error Message (reused from Projects)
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

// Login Form Component (copied from Projects.jsx lines 95-204)
export function LoginForm({ email, setEmail, password, setPassword, onSubmit, loading, error }) {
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

// Standalone Login Page Component (uses LoginForm above)
function Login() {
  const [isRegister, setIsRegister] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [registerPassword2, setRegisterPassword2] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  const handleRegisterSubmit = async (e) => {
    e.preventDefault()
    if (password !== registerPassword2) {
      setError('Passwords do not match!')
      return
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters!')
      return
    }
    await handleLogin(e, true)
  }

  const handleLogin = async (e, isRegisterMode = false) => {
    e.preventDefault()
    try {
      setLoading(true)
      setError(null)

      const endpoint = isRegisterMode ? `${API_BASE}/auth/register` : `${API_BASE}/auth/login`
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.details || 'Authentication failed')
      }

      const result = await response.json()
      const token = result.data.token
      
      localStorage.setItem('token', token)
      navigate('/projects')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <LoginForm
      email={email}
      setEmail={setEmail}
      password={password}
      setPassword={setPassword}
      onSubmit={handleLogin}
      loading={loading}
      error={error}
    />
  )
}

export default Login
