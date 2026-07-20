/**
 * Projects Component (Route: "/projects")
 * Displays list of student projects
 */

const PROJECT_LIST = [
  {
    id: 1,
    title: 'Smart Classroom Management System',
    description: 'A web platform for equipment fault reporting in classrooms and labs with admin dashboard and real-time status tracking.',
    techStack: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'AWS EC2'],
    githubLink: 'https://github.com/surejasmit/SGP-Project',
  },
  {
    id: 2,
    title: 'IdeaValidator',
    description: 'AI-powered startup validation platform using Google Gemini API. Generates market analysis, competitor breakdowns, and 7-day validation plans.',
    techStack: ['React', 'Flask', 'PostgreSQL', 'Google Gemini API', 'Vercel'],
    githubLink: 'https://github.com/Yug103/GenAI-Startup-Analyzer',
  },
  {
    id: 3,
    title: 'Portfolio Website',
    description: 'Personal portfolio built with React + Vite demonstrating component architecture, routing, and state management.',
    techStack: ['React', 'Vite', 'TailwindCSS', 'React Router'],
    githubLink: 'https://github.com/Vrajcharusat24',
  },
]

function Projects() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">Projects</h1>
        <p className="text-slate-400">Here are some of my recent projects</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {PROJECT_LIST.map((project) => (
          <article
            key={project.id}
            className="bg-slate-900/80 backdrop-blur-sm border border-slate-800 rounded-xl p-6 hover:border-slate-700 transition-all duration-200 hover:shadow-xl hover:shadow-black/20"
          >
            <h2 className="text-2xl font-bold text-white mb-3">{project.title}</h2>
            <p className="text-slate-300 mb-4 leading-relaxed">{project.description}</p>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 mb-4">
              {project.techStack.map((tech, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-slate-800/50 text-slate-400 text-sm rounded-lg border border-slate-700/50"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* GitHub Link */}
            {project.githubLink && (
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary-400 hover:text-primary-300 font-medium transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                </svg>
                View on GitHub
              </a>
            )}
          </article>
        ))}
      </div>
    </div>
  )
}

export default Projects
