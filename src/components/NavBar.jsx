import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { motion } from 'framer-motion'

/**
 * NavBar Component - Premium Glassmorphism Edition
 * Navigation with routing links and smooth animations
 * 
 * Features:
 * - Glassmorphic design with backdrop blur
 * - Active route animation
 * - Mobile hamburger menu with smooth slide-in
 * - Social icons
 * - Theme toggle placeholder
 */
function NavBar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/projects', label: 'Projects' },
    { path: '/todos', label: 'Todos' },
    { path: '/contact', label: 'Contact' },
  ]

  const socialLinks = [
    { icon: '🐙', href: 'https://github.com/vrajsutariya24', label: 'GitHub' },
    { icon: '✉️', href: 'https://mail.google.com/mail/?view=cm&fs=1&to=vrajsutariya2402@gmail.com', label: 'Email' },
  ]

  return (
    <nav className="glass-card fixed top-0 left-0 right-0 z-50 border-b border-white/10 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Link 
              to="/" 
              className="text-2xl font-heading font-bold bg-gradient-to-r from-accent-400 to-secondary-500 bg-clip-text text-transparent hover:from-accent-500 hover:to-secondary-600 transition-all"
            >
              &lt;VS/&gt;
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center space-x-1">
            {navLinks.map((link, i) => (
              <motion.li 
                key={link.path}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Link
                  to={link.path}
                  className={`relative px-4 py-2 font-medium rounded-lg transition-colors duration-300 ${
                    isActive(link.path)
                      ? 'text-accent-400'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive(link.path) && (
                    <motion.div
                      layoutId="underline"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-accent-400 to-secondary-500"
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </Link>
              </motion.li>
            ))}
          </ul>

          {/* Desktop Social Icons */}
          <div className="hidden md:flex items-center space-x-3">
            {socialLinks.map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.95 }}
                aria-label={link.label}
                title={link.label}
                className="text-slate-400 hover:text-accent-400 transition-colors text-lg"
              >
                {link.icon}
              </motion.a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-slate-300 hover:text-white focus-visible:ring-2 focus-visible:ring-offset-slate-950 rounded p-2"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <motion.ul 
            className="md:hidden mt-4 space-y-2 pb-4"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            {navLinks.map((link) => (
              <motion.li key={link.path}>
                <Link
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                    isActive(link.path)
                      ? 'bg-gradient-to-r from-accent-400/20 to-secondary-500/20 text-accent-400 border border-accent-400/30'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {link.label}
                </Link>
              </motion.li>
            ))}
            
            {/* Mobile Social Icons */}
            <li className="flex items-center gap-2 pt-2 pl-4">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={link.label}
                  title={link.label}
                  className="text-slate-400 hover:text-accent-400 transition-colors text-lg"
                >
                  {link.icon}
                </a>
              ))}
            </li>
          </motion.ul>
        )}
      </div>
    </nav>
  )
}

export default NavBar
