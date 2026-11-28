import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Github, Mail, Heart } from 'lucide-react'

/**
 * Footer Component - Premium Minimal Design
 * Displays contact and copyright info with social links
 * 
 * Props:
 * - name: string - student name for copyright
 */
function Footer({ name }) {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { Icon: Github, href: 'https://github.com/vrajsutariya24', label: 'GitHub Profile' },
    { Icon: Mail, href: 'https://mail.google.com/mail/?view=cm&fs=1&to=vrajsutariya2402@gmail.com', label: 'Email' },
  ]

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Projects', path: '/projects' },
    { label: 'Contact', path: '/contact' },
  ]

  return (
    <footer className="glass-card border-t border-white/10 mt-16 md:mt-24 py-12 px-6 rounded-none md:rounded-2xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Left: Branding */}
          <div className="text-center md:text-left">
            <motion.h3
              className="text-xl font-heading font-bold bg-gradient-to-r from-accent-400 to-secondary-500 bg-clip-text text-transparent"
              whileHover={{ scale: 1.05 }}
            >
              &lt;VS/&gt;
            </motion.h3>
            <p className="text-sm text-slate-400 mt-2">
              Building tomorrow's web, today.
            </p>
          </div>

          {/* Center: Quick links */}
          <div className="text-center">
            <div className="flex justify-center gap-6">
              {navLinks.map((link) => (
                <motion.div
                  key={link.label}
                  whileHover={{ color: '#06b6d4' }}
                >
                  <Link
                    to={link.path}
                    className="text-sm text-slate-400 hover:text-accent-400 transition-colors cursor-pointer no-underline"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Social icons */}
          <div className="flex justify-center md:justify-end gap-4">
            {socialLinks.map(({ Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={label}
                title={label}
                whileHover={{ scale: 1.2, y: -3 }}
                whileTap={{ scale: 0.9 }}
                className="text-slate-400 hover:text-accent-400 transition-colors"
              >
                <Icon className="w-5 h-5" />
              </motion.a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <motion.div
          className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        />

        {/* Copyright and credit */}
        <div className="text-center text-sm text-slate-500 space-y-2">
          <p className="flex items-center justify-center gap-1">
            © {currentYear} {name}. Built with <Heart className="w-4 h-4 text-accent-400" /> React + Vite
          </p>
          <p>Designed for premium experience. Code for impact.</p>
        </div>
      </motion.div>
    </footer>
  )
}

export default Footer
