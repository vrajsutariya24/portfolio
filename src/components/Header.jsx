import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Github, Mail, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

/**
 * Header Component - Premium Hero Section
 * Displays animated hero with name, role, typing effect, and social icons
 * 
 * Props:
 * - name: string - student name
 * - themeColor: string - optional color for styling
 */
function Header({ name, themeColor }) {
  const [displayedText, setDisplayedText] = useState('')
  const roleText = 'AIML Student | Full-Stack Developer'
  
  // Typing effect
  useEffect(() => {
    let index = 0
    const timer = setInterval(() => {
      if (index <= roleText.length) {
        setDisplayedText(roleText.slice(0, index))
        index++
      } else {
        clearInterval(timer)
      }
    }, 50)
    return () => clearInterval(timer)
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  }

  const socialIcons = [
    { Icon: Github, href: 'https://github.com/vrajsutariya24', label: 'GitHub Profile' },
    { Icon: Mail, href: 'mailto:vrajsutariya2402@gmail.com', label: 'Email' },
  ]

  return (
    <section className="relative overflow-hidden pt-24 pb-16 md:pt-32 md:pb-24">
      {/* Animated background elements */}
      <motion.div
        className="absolute top-20 right-10 w-72 h-72 bg-gradient-to-r from-accent-400/20 to-secondary-500/20 rounded-full blur-3xl hidden sm:block"
        animate={{ y: [0, 40, 0], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute -bottom-20 -left-20 w-96 h-96 bg-gradient-to-r from-primary-400/15 to-accent-400/15 rounded-full blur-3xl"
        animate={{ y: [0, -40, 0], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, delay: 1 }}
      />

      <motion.div
        className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="flex flex-col items-center text-center space-y-6">
          {/* Hero content - centered */}
          <div className="space-y-6 w-full">
            {/* Greeting badge */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center justify-center gap-2 glass-card-sm px-4 py-2 w-fit mx-auto"
            >
              <span className="text-2xl">👋</span>
              <span className="text-sm text-slate-300">Welcome to my portfolio</span>
            </motion.div>

            {/* Name with gradient */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold gradient-text-lg leading-tight"
            >
              {name}
            </motion.h1>

            {/* Typing effect role */}
            <motion.div variants={itemVariants} className="space-y-2">
              <div className="text-lg sm:text-xl md:text-2xl text-accent-400 font-semibold min-h-[2rem]">
                {displayedText}
                <span className={`ml-1 ${displayedText === roleText ? 'hidden' : ''}`}>|</span>
              </div>
              <p className="text-base sm:text-lg text-slate-400">
                AIML Student at CHARUSAT | Building AI-powered web experiences
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/projects"
                  className="btn-primary inline-flex items-center justify-center gap-2 group whitespace-nowrap"
                >
                  View My Projects
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/contact"
                  className="btn-secondary inline-flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  Get In Touch
                  <Mail className="w-5 h-5" />
                </Link>
              </motion.div>
            </motion.div>

            {/* Social Icons */}
            <motion.div variants={itemVariants} className="flex items-center justify-center gap-4 pt-4">
              <span className="text-sm text-slate-500">Connect:</span>
              <div className="flex gap-3">
                {socialIcons.map(({ Icon, href, label }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    aria-label={label}
                    title={label}
                    whileHover={{ scale: 1.2, y: -3 }}
                    whileTap={{ scale: 0.9 }}
                    className="glass-card-sm p-3 text-slate-400 hover:text-accent-400 transition-colors"
                  >
                    <Icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 hidden sm:flex"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="flex flex-col items-center gap-2 text-slate-400">
            <span className="text-sm">Scroll to explore</span>
            <svg className="w-5 h-5 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Header
