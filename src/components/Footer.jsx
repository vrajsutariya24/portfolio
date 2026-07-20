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
    <div className="bg-slate-900/80 backdrop-blur-sm border-t border-slate-800 rounded-xl py-6 px-6 mt-8">
      <div className="text-center">
        <p className="text-slate-500 text-sm">
          © {currentYear} {name}. Built with React + Vite + React Router.
        </p>
      </div>
    </div>
  )
}

export default Footer
