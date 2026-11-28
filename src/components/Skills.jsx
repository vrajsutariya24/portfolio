import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'

/**
 * Skills Component - Premium Grouped Categories
 * Displays skills organized by category with animated chips
 * 
 * Props:
 * - skillList: array of strings - list of skills
 */
function Skills({ skillList }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  // Group skills by category
  const skillCategories = {
    'Frontend': ['JavaScript', 'React', 'HTML/CSS', 'TailwindCSS', 'React Router'],
    'Backend': ['Node.js', 'Python', 'MongoDB'],
    'DevTools': ['Git', 'Vite', 'npm'],
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  }

  const categoryVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  const skillVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4 },
    },
  }

  return (
    <section ref={ref} className="py-16 md:py-24">
      <motion.div
        className="space-y-12"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {/* Header */}
        <motion.div variants={categoryVariants}>
          <h2 className="text-4xl md:text-5xl font-heading font-bold gradient-text-lg mb-3">
            Skills & Technologies
          </h2>
          <p className="text-slate-400 text-lg">
            Tools and technologies I work with to bring ideas to life
          </p>
        </motion.div>

        {/* Skill Categories */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
        >
          {Object.entries(skillCategories).map(([category, skills]) => (
            <motion.div
              key={category}
              variants={categoryVariants}
              className="glass-card p-8 border-l-4 border-accent-400/50 hover:border-accent-400 transition-colors group"
            >
              {/* Category title */}
              <h3 className="text-xl font-heading font-bold text-white mb-6 group-hover:text-accent-400 transition-colors">
                {category}
              </h3>

              {/* Skills grid */}
              <div className="space-y-3">
                {skills.map((skill, idx) => (
                  <motion.div
                    key={skill}
                    variants={skillVariants}
                    transition={{ delay: idx * 0.1 }}
                    whileHover={{ x: 4 }}
                    className="flex items-center gap-3 group/item cursor-default"
                  >
                    {/* Progress bar */}
                    <div className="flex-1 space-y-1">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-slate-300 group-hover/item:text-accent-400 transition-colors">
                          {skill}
                        </span>
                      </div>
                      <motion.div
                        className="h-1.5 bg-slate-700/50 rounded-full overflow-hidden"
                      >
                        <motion.div
                          className="h-full bg-gradient-to-r from-accent-400 to-secondary-500 rounded-full"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${70 + Math.random() * 30}%` }}
                          transition={{ duration: 1, delay: idx * 0.1 }}
                          viewport={{ once: true }}
                        />
                      </motion.div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* All skills as chips */}
        <motion.div
          variants={categoryVariants}
          className="glass-card p-8"
        >
          <h3 className="text-xl font-heading font-bold text-white mb-6">All Technologies</h3>
          <div className="flex flex-wrap gap-3">
            {skillList.map((skill, idx) => (
              <motion.div
                key={skill}
                variants={skillVariants}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ scale: 1.08, y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="skill-chip px-4 py-2 glass-card-sm text-sm text-slate-300 rounded-full border border-accent-400/20 hover:border-accent-400/50 hover:text-accent-300 hover:shadow-glow transition-all cursor-default"
              >
                {skill}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Skills
