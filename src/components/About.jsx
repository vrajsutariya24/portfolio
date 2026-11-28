import { useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { BookOpen, Zap, Trophy } from 'lucide-react'

/**
 * About Component - Premium Two-Column Layout
 * Displays bio with animated stat counters
 */
function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })
  const [stats, setStats] = useState({ projects: 0, technologies: 0, practicals: 0 })

  useEffect(() => {
    if (!isInView) return

    const targets = { projects: 15, technologies: 20, practicals: 7 }
    const duration = 2000
    const startTime = Date.now()

    const updateStats = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)

      setStats({
        projects: Math.floor(targets.projects * progress),
        technologies: Math.floor(targets.technologies * progress),
        practicals: Math.floor(targets.practicals * progress),
      })

      if (progress < 1) {
        requestAnimationFrame(updateStats)
      }
    }

    requestAnimationFrame(updateStats)
  }, [isInView])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section ref={ref} className="py-16 md:py-24">
      <motion.div
        className="glass-card p-8 md:p-12"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Left: Bio */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-heading font-bold gradient-text-lg">
              About Me
            </h2>
            
            <div className="space-y-4 text-slate-300 leading-relaxed">
              <p>
                I'm a 3rd year AIML student at Charotar University of Science & Technology, passionate about bridging 
                the gap between artificial intelligence and practical web development.
              </p>
              <p>
                My journey in tech spans full-stack web development, AI/ML implementations, and building scalable 
                solutions. I believe in writing clean, maintainable code and creating experiences that matter.
              </p>
              <p>
                When I'm not coding, you'll find me exploring new frameworks, contributing to open-source, or 
                brainstorming innovative AI applications.
              </p>
            </div>

            {/* Skills preview */}
            <motion.div 
              variants={itemVariants}
              className="pt-4 space-y-3"
            >
              <p className="text-sm text-slate-400 font-medium">Featured Skills:</p>
              <div className="flex flex-wrap gap-2">
                {['React', 'Node.js', 'MongoDB', 'Python', 'AI/ML', 'TailwindCSS'].map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.05 }}
                    className="px-3 py-1 glass-card-sm text-sm text-accent-400 border border-accent-400/30 rounded-full"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Stats */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6"
          >
            {[
              { icon: Trophy, label: 'Projects', value: stats.projects, suffix: '+' },
              { icon: Zap, label: 'Technologies', value: stats.technologies, suffix: '+' },
              { icon: BookOpen, label: 'Practicals', value: stats.practicals, suffix: '' },
            ].map(({ icon: Icon, label, value, suffix }, idx) => (
              <motion.div
                key={label}
                variants={itemVariants}
                className="glass-card-sm p-6 text-center border border-white/10 rounded-xl hover:border-accent-400/50 transition-colors"
              >
                <motion.div
                  className="text-accent-400 mb-3 flex justify-center"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ delay: idx * 0.2, duration: 2, repeat: Infinity }}
                >
                  <Icon className="w-8 h-8" />
                </motion.div>
                <div className="text-4xl font-heading font-bold text-white mb-2">
                  {value}
                  <span className="text-2xl text-accent-400">{suffix}</span>
                </div>
                <p className="text-sm text-slate-400">{label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}

export default About
