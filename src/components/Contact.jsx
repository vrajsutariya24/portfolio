import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, MapPin, Github, Download, Copy, Clock, Send, Check } from 'lucide-react'

/**
 * Contact Component - Redesigned with quick actions and improved form
 * Features: Available badge, quick action buttons, contact info cards, 
 * improved form with subject selector and validation, mailto link submission
 */
function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('Collaboration')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [copied, setCopied] = useState(false)
  const [validationErrors, setValidationErrors] = useState({})

  const maxChars = 500
  const charCount = message.length
  const EMAIL = 'vrajsutariya2402@gmail.com'

  // Email validation regex
  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

  // Validate form
  const validateForm = () => {
    const errors = {}
    if (!name.trim()) errors.name = 'Name is required'
    if (!email.trim()) errors.email = 'Email is required'
    else if (!isValidEmail(email)) errors.email = 'Valid email is required'
    if (message.trim().length < 10) errors.message = 'Message must be at least 10 characters'
    return errors
  }

  // Handle submit - open mailto with prefilled values
  const handleSubmit = (e) => {
    e.preventDefault()
    
    const errors = validateForm()
    setValidationErrors(errors)
    
    if (Object.keys(errors).length > 0) return

    // Build mailto link with subject and body
    const mailtoLink = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    )}`
    
    window.location.href = mailtoLink
    
    // Show success state
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setName('')
      setEmail('')
      setMessage('')
      setValidationErrors({})
    }, 3000)
  }

  // Copy email to clipboard
  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  // Form validation helpers
  const isFormValid = () => {
    return name.trim() && isValidEmail(email) && message.trim().length >= 10
  }

  const handleNameChange = (e) => {
    setName(e.target.value)
    if (validationErrors.name) setValidationErrors({ ...validationErrors, name: '' })
  }

  const handleEmailChange = (e) => {
    setEmail(e.target.value)
    if (validationErrors.email) setValidationErrors({ ...validationErrors, email: '' })
  }

  const handleMessageChange = (e) => {
    const value = e.target.value.slice(0, maxChars)
    setMessage(value)
    if (validationErrors.message) setValidationErrors({ ...validationErrors, message: '' })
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
        <motion.div variants={itemVariants} className="text-center space-y-4 md:space-y-6">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold gradient-text-lg">
            Get In Touch
          </h1>
          
          {/* Available Badge */}
          <motion.div
            className="inline-flex items-center gap-2 glass-card-sm px-4 py-2 w-fit mx-auto"
            animate={{ opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-sm font-medium text-green-300">Available for internships</span>
          </motion.div>
          
          <div className="space-y-2">
            <p className="text-lg md:text-xl font-medium text-slate-200">
              Let's build something together
            </p>
            <p className="text-base md:text-lg text-slate-400 max-w-2xl mx-auto px-4 md:px-0">
              Open to internships and freelance projects. I usually reply within 24 hours.
            </p>
          </div>
        </motion.div>

        {/* Quick Actions Row */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center flex-wrap">
          <motion.a
            href={`mailto:${EMAIL}`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Send email"
            className="btn-primary inline-flex items-center justify-center gap-2 whitespace-nowrap"
          >
            <Mail className="w-5 h-5" />
            Email me
          </motion.a>

          <motion.button
            onClick={handleCopyEmail}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Copy email address"
            className="btn-secondary inline-flex items-center justify-center gap-2 whitespace-nowrap"
          >
            {copied ? (
              <>
                <Check className="w-5 h-5" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-5 h-5" />
                Copy email
              </>
            )}
          </motion.button>

          <motion.a
            href="/resume.pdf"
            download
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Download resume"
            className="btn-secondary inline-flex items-center justify-center gap-2 whitespace-nowrap"
          >
            <Download className="w-5 h-5" />
            Resume
          </motion.a>

          <motion.a
            href="https://github.com/vrajsutariya24"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Visit GitHub profile"
            className="btn-secondary inline-flex items-center justify-center gap-2 whitespace-nowrap"
          >
            <Github className="w-5 h-5" />
            GitHub
          </motion.a>
        </motion.div>

        {/* Form and Info Cards */}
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
                  className="text-5xl mb-4 text-green-400"
                >
                  <Check className="w-16 h-16 mx-auto" />
                </motion.div>
                <h3 className="text-2xl font-bold text-white mb-2">Thanks!</h3>
                <p className="text-slate-400">Your email app should open. I'll get back to you soon.</p>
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
                    onChange={handleNameChange}
                    placeholder="John Doe"
                    whileFocus={{ scale: 1.01 }}
                    className={`w-full px-3 md:px-4 py-2 md:py-3 glass-card-sm border rounded-lg text-white placeholder-slate-500 focus-visible:border-accent-400 transition-colors focus-visible:shadow-glow text-sm md:text-base ${
                      validationErrors.name ? 'border-red-500/50' : 'border-white/10'
                    }`}
                  />
                  {validationErrors.name && (
                    <p className="text-xs text-red-400">{validationErrors.name}</p>
                  )}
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
                    onChange={handleEmailChange}
                    placeholder="john@example.com"
                    whileFocus={{ scale: 1.01 }}
                    className={`w-full px-3 md:px-4 py-2 md:py-3 glass-card-sm border rounded-lg text-white placeholder-slate-500 focus-visible:border-accent-400 transition-colors focus-visible:shadow-glow text-sm md:text-base ${
                      validationErrors.email ? 'border-red-500/50' : 'border-white/10'
                    }`}
                  />
                  {validationErrors.email && (
                    <p className="text-xs text-red-400">{validationErrors.email}</p>
                  )}
                </motion.div>

                {/* Subject Select */}
                <motion.div variants={itemVariants} className="space-y-2">
                  <label htmlFor="subject" className="block text-sm font-medium text-slate-300">
                    Subject
                  </label>
                  <motion.select
                    id="subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    whileFocus={{ scale: 1.01 }}
                    className="w-full px-3 md:px-4 py-2 md:py-3 glass-card-sm border border-white/10 rounded-lg text-white bg-slate-900/50 focus-visible:border-accent-400 transition-colors focus-visible:shadow-glow text-sm md:text-base cursor-pointer"
                  >
                    <option value="Internship">Internship Opportunity</option>
                    <option value="Freelance project">Freelance Project</option>
                    <option value="Collaboration">Collaboration</option>
                    <option value="Just saying hi">Just saying hi</option>
                  </motion.select>
                </motion.div>

                {/* Message Input */}
                <motion.div variants={itemVariants} className="space-y-2 relative">
                  <div className="flex justify-between items-center">
                    <label htmlFor="message" className="block text-sm font-medium text-slate-300">
                      Message
                    </label>
                    <span className="text-xs text-slate-500">Min 10 chars, max {maxChars}</span>
                  </div>
                  <motion.textarea
                    id="message"
                    value={message}
                    onChange={handleMessageChange}
                    placeholder="Tell me about your project..."
                    rows={4}
                    whileFocus={{ scale: 1.01 }}
                    className={`w-full px-3 md:px-4 py-2 md:py-3 glass-card-sm border rounded-lg text-white placeholder-slate-500 focus-visible:border-accent-400 transition-colors focus-visible:shadow-glow resize-none text-sm md:text-base ${
                      validationErrors.message ? 'border-red-500/50' : 'border-white/10'
                    }`}
                  />
                  {validationErrors.message && (
                    <p className="text-xs text-red-400">{validationErrors.message}</p>
                  )}
                  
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
                  disabled={!isFormValid()}
                  whileHover={isFormValid() ? { scale: 1.05 } : {}}
                  whileTap={isFormValid() ? { scale: 0.95 } : {}}
                  className={`w-full inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-all py-3 ${
                    isFormValid()
                      ? 'btn-primary'
                      : 'bg-slate-700/50 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  Send Message
                  <Send className="w-5 h-5" />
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
                href: `mailto:${EMAIL}`,
              },
              {
                Icon: Clock,
                label: 'Response time',
                value: 'Within 24 hours',
                href: null,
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
                  <div className="p-3 glass-card-sm rounded-lg group-hover:text-accent-400 transition-colors text-secondary-400 flex-shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-white mb-1">{label}</h3>
                    {href ? (
                      <a
                        href={href}
                        target={href.startsWith('http') ? '_blank' : undefined}
                        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        aria-label={label}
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
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}

export default Contact
