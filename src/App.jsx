import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Suspense, lazy } from 'react'
import { motion } from 'framer-motion'
import NavBar from './components/NavBar'

/**
 * Practical 8: Code-Splitting with React.lazy() and Suspense
 * 
 * Benefits:
 * - Smaller initial bundle size
 * - Faster first page load (LCP improvement)
 * - Chunks loaded on-demand when routes are accessed
 * - Each component is a separate file in production
 * 
 * Performance Improvement:
 * - Before: main.bundle.js includes all components (~200KB)
 * - After: main.bundle.js (~80KB) + Home.chunk.js + Projects.chunk.js + etc.
 */

// Lazy-loaded route components
const Home = lazy(() => import('./components/Home'))
const Projects = lazy(() => import('./components/Projects'))
const Login = lazy(() => import('./components/Login'))
const Contact = lazy(() => import('./components/Contact'))
const Todo = lazy(() => import('./components/Todo'))

// Loading Fallback Component
function LoadingSpinner() {
  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-[60vh]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <motion.div
        className="w-16 h-16 rounded-full border-4 border-transparent border-t-accent-400 border-r-secondary-500"
        animate={{ rotate: 360 }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
      />
      <motion.p
        className="mt-4 text-slate-400 text-lg"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        Loading page...
      </motion.p>
    </motion.div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-100 relative overflow-x-hidden">
        {/* Animated background gradient mesh */}
        <div className="fixed inset-0 -z-50">
          <motion.div
            className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-r from-accent-400/20 to-secondary-500/20 rounded-full blur-3xl"
            animate={{ y: [0, 100, 0], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 10, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-r from-primary-400/15 to-accent-400/15 rounded-full blur-3xl"
            animate={{ y: [0, -100, 0], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 12, repeat: Infinity, delay: 1 }}
          />
        </div>

        <NavBar />
        
        <main className="relative z-10 max-w-6xl mx-auto px-6 py-8 pt-32">
          <Suspense fallback={<LoadingSpinner />}>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/" element={<Home />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/:username" element={<Projects />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/todos" element={<Todo />} />
            </Routes>
          </Suspense>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
