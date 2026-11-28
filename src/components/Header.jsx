import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, ArrowRight } from 'lucide-react'

/**
 * Header Component - Premium Hero Section
 * Displays animated hero with name, role, typing effect, profile image, and social icons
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
    { Icon: Linkedin, href: 'https://linkedin.com/in/vrajsutariya', label: 'LinkedIn' },
    { Icon: Mail, href: 'mailto:vrajsutariya2402@gmail.com', label: 'Email' },
  ]

  return (
    <section className="relative overflow-hidden pt-24 pb-16 md:pt-32 md:pb-24">
      {/* Animated background elements */}
      <motion.div
        className="absolute top-20 right-10 w-72 h-72 bg-gradient-to-r from-accent-400/20 to-secondary-500/20 rounded-full blur-3xl"
        animate={{ y: [0, 40, 0], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute -bottom-20 -left-20 w-96 h-96 bg-gradient-to-r from-primary-400/15 to-accent-400/15 rounded-full blur-3xl"
        animate={{ y: [0, -40, 0], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, delay: 1 }}
      />

      <motion.div
        className="relative z-10 max-w-4xl mx-auto px-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left side: Text content */}
          <div className="space-y-6">
            {/* Greeting badge */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 glass-card-sm px-4 py-2 w-fit"
            >
              <span className="text-2xl">👋</span>
              <span className="text-sm text-slate-300">Welcome to my portfolio</span>
            </motion.div>

            {/* Name with gradient */}
            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold gradient-text-lg leading-tight"
            >
              {name}
            </motion.h1>

            {/* Typing effect role */}
            <motion.div variants={itemVariants} className="space-y-2">
              <div className="text-xl md:text-2xl text-accent-400 font-semibold min-h-[2rem]">
                {displayedText}
                <span className={`ml-1 ${displayedText === roleText ? 'hidden' : ''}`}>|</span>
              </div>
              <p className="text-lg text-slate-400">
                3rd Year AIML Student at CHARUSAT | Building AI-powered web experiences
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 pt-4">
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary inline-flex items-center justify-center gap-2 group"
              >
                View My Projects
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.a>
              <motion.a
                href="mailto:vrajsutariya2402@gmail.com"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary inline-flex items-center justify-center gap-2"
              >
                Get In Touch
                <Mail className="w-5 h-5" />
              </motion.a>
            </motion.div>

            {/* Social Icons */}
            <motion.div variants={itemVariants} className="flex items-center gap-4 pt-4">
              <span className="text-sm text-slate-500">Follow me:</span>
              <div className="flex gap-3">
                {socialIcons.map(({ Icon, href, label }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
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

          {/* Right side: Profile image with glow */}
          <motion.div
            variants={itemVariants}
            className="relative h-96 md:h-full min-h-[400px] flex items-center justify-center"
          >
            {/* Glow ring */}
            <motion.div
              className="absolute inset-0 rounded-2xl bg-gradient-to-r from-accent-400/20 to-secondary-500/20 blur-2xl"
              animate={{ opacity: [0.5, 0.8, 0.5] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            
            {/* Profile image placeholder */}
            <motion.div
              className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden glass-card shadow-glow-lg border-2 border-accent-400/30"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              {/* Placeholder gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent-400/30 via-secondary-500/30 to-primary-400/30 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-8xl mb-4">👨‍💻</div>
                  <p className="text-slate-300 font-medium">Your Photo Here</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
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
