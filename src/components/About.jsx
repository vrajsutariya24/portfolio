/**
 * About Component
 * Displays short bio text
 */
function About() {
  return (
    <section className="bg-slate-900/80 backdrop-blur-sm border border-slate-800 rounded-xl p-6 sm:p-8">
      <h2 className="text-3xl font-bold text-white mb-4">About Me</h2>
      <p className="text-lg text-slate-300 leading-relaxed">
        I'm a 3rd year AIML student at Charotar University of Science & Technology. 
        I build full-stack web applications and enjoy integrating AI into real, useful tools. 
        Currently learning React, exploring modern web development frameworks, and working on 
        projects that solve real-world problems.
      </p>
    </section>
  )
}

export default About
