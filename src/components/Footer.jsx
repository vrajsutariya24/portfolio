/**
 * Footer Component
 * Displays contact and copyright info
 * 
 * Props:
 * - name: string - student name for copyright
 */
function Footer({ name }) {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-slate-900/80 backdrop-blur-sm border-t border-slate-800 py-8 px-6 mt-12">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-slate-400 mb-2">
          Contact: <a href="mailto:vrajsutariya2402@gmail.com" className="text-primary-400 hover:text-primary-300">
            vrajsutariya2402@gmail.com
          </a>
        </p>
        <p className="text-slate-500 text-sm">
          © {currentYear} {name}. Built with React + Vite.
        </p>
      </div>
    </footer>
  )
}

export default Footer
