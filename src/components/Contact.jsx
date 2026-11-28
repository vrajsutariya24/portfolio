import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send } from 'lucide-react'

/**
 * Contact Component - Premium Form Design
 * Controlled form with live character counter and social links
 */
function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [showTooltip, setShowTooltip] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const maxChars = 500
  const charCount = message.length

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) return

    // Simulate sending
    setSubmitted(true)
    setTimeout(() => {
      setName('')
      setEmail('')
      setMessage('')
      setSubmitted(false)
    }, 2000)
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <div className="py-12">
      <motion.div
        className="space-y-12"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="text-center space-y-3 md:space-y-4">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold gradient-text-lg">
            Get In Touch
          </h1>
          <p className="text-base md:text-lg text-slate-400 max-w-2xl mx-auto px-4 md:px-0">
            Have a project in mind? Let's collaborate and create something amazing together.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          {/* Contact Form */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-2 glass-card p-6 md:p-8 space-y-6"
          >
            <h2 className="text-2xl font-heading font-bold text-white">Send a Message</h2>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center"
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 0.6 }}
                  className="text-5xl mb-4"
                >
                  ✓
                </motion.div>
                <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                <p className="text-slate-400">Thanks for reaching out. I'll get back to you soon.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name Input */}
                <motion.div variants={itemVariants} className="space-y-2">
                  <label htmlFor="name" className="block text-sm font-medium text-slate-300">
                    Your Name
                  </label>
                  <motion.input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    required
                    whileFocus={{ scale: 1.01 }}
                    className="w-full px-3 md:px-4 py-2 md:py-3 glass-card-sm border border-white/10 rounded-lg text-white placeholder-slate-500 focus-visible:border-accent-400 transition-colors focus-visible:shadow-glow text-sm md:text-base"
                  />
                </motion.div>

                {/* Email Input */}
                <motion.div variants={itemVariants} className="space-y-2">
                  <label htmlFor="email" className="block text-sm font-medium text-slate-300">
                    Your Email
                  </label>
                  <motion.input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@example.com"
                    required
                    whileFocus={{ scale: 1.01 }}
                    className="w-full px-3 md:px-4 py-2 md:py-3 glass-card-sm border border-white/10 rounded-lg text-white placeholder-slate-500 focus-visible:border-accent-400 transition-colors focus-visible:shadow-glow text-sm md:text-base"
                  />
                </motion.div>

                {/* Message Input */}
                <motion.div variants={itemVariants} className="space-y-2 relative">
                  <div className="flex justify-between items-center">
                    <label htmlFor="message" className="block text-sm font-medium text-slate-300">
                      Message
                    </label>
                    <div className="relative">
                      <button
                        type="button"
                        onMouseEnter={() => setShowTooltip(true)}
                        onMouseLeave={() => setShowTooltip(false)}
                        className="text-xs text-slate-500 hover:text-slate-400 cursor-help"
                      >
                        Max {maxChars} chars
                      </button>
                      {showTooltip && (
                        <motion.div
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="absolute bottom-full right-0 mb-2 px-3 py-1 glass-card-sm text-xs text-slate-300 rounded whitespace-nowrap z-10"
                        >
                          Keep it concise and clear
                        </motion.div>
                      )}
                    </div>
                  </div>
                  <motion.textarea
                    id="message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value.slice(0, maxChars))}
                    placeholder="Tell me about your project..."
                    rows={4}
                    required
                    whileFocus={{ scale: 1.01 }}
                    className="w-full px-3 md:px-4 py-2 md:py-3 glass-card-sm border border-white/10 rounded-lg text-white placeholder-slate-500 focus-visible:border-accent-400 transition-colors focus-visible:shadow-glow resize-none text-sm md:text-base"
                  />
                  
                  {/* Character counter */}
                  <div className="flex justify-between items-center pt-2">
                    <p className={`text-xs transition-colors ${
                      charCount > maxChars * 0.8 
                        ? 'text-accent-400' 
                        : 'text-slate-500'
                    }`}>
                      Characters: {charCount} / {maxChars}
                    </p>
                    <motion.div
                      className="h-1.5 w-24 bg-slate-700 rounded-full overflow-hidden"
                    >
                      <motion.div
                        className="h-full bg-gradient-to-r from-accent-400 to-secondary-500"
                        animate={{ width: `${(charCount / maxChars) * 100}%` }}
                        transition={{ duration: 0.3 }}
                      />
                    </motion.div>
                  </div>
                </motion.div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  disabled={!name.trim() || !email.trim() || !message.trim()}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-primary w-full inline-flex items-center justify-center gap-2 group disabled:opacity-50"
                >
                  Send Message
                  <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </form>
            )}
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={itemVariants} className="space-y-6">
            {[
              {
                Icon: Mail,
                label: 'Email',
                value: 'vrajsutariya2402@gmail.com',
                href: 'mailto:vrajsutariya2402@gmail.com',
              },
              {
                Icon: Phone,
                label: 'Phone',
                value: '+91 (Your Number)',
                href: 'tel:',
              },
              {
                Icon: MapPin,
                label: 'Location',
                value: 'Gujarat, India',
                href: null,
              },
            ].map(({ Icon, label, value, href }) => (
              <motion.div
                key={label}
                variants={itemVariants}
                className="glass-card p-6 border-l-4 border-accent-400/50 hover:border-accent-400 transition-colors group"
                whileHover={{ x: 4 }}
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 glass-card-sm rounded-lg group-hover:text-accent-400 transition-colors text-secondary-400">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-white mb-1">{label}</h3>
                    {href ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-400 hover:text-accent-400 transition-colors text-sm break-all"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-slate-400 text-sm">{value}</p>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Social CTA */}
            <motion.div
              variants={itemVariants}
              className="glass-card p-6 text-center border-t border-white/10 pt-6"
            >
              <p className="text-sm text-slate-400 mb-4">Or reach me on</p>
              <div className="flex justify-center gap-3">
                {[
                  { emoji: '🐙', href: 'https://github.com/vrajsutariya24', label: 'GitHub Profile' },
                  { emoji: '✉️', href: 'mailto:vrajsutariya2402@gmail.com', label: 'Email' },
                ].map(({ emoji, href, label }, idx) => (
                  <motion.a
                    key={idx}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    aria-label={label}
                    title={label}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    className="text-2xl hover:opacity-80 transition-opacity"
                  >
                    {emoji}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}

export default Contact
