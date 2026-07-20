/**
 * Skills Component
 * Displays list of skills received as props
 * 
 * Props:
 * - skillList: array of strings - list of skills
 */
function Skills({ skillList }) {
  return (
    <section className="bg-slate-900/80 backdrop-blur-sm border border-slate-800 rounded-xl p-6 sm:p-8">
      <h2 className="text-3xl font-bold text-white mb-6">Skills</h2>
      <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {skillList.map((skill) => (
          <li 
            key={skill}
            className="skill-chip px-4 py-2 bg-slate-800/50 text-slate-300 text-center rounded-lg border border-transparent"
          >
            {skill}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Skills
