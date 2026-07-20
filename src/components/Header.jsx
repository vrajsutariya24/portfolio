/**
 * Header Component
 * Displays site title and student name
 * 
 * Props:
 * - name: string - student name
 * - themeColor: string - optional color for styling
 */
function Header({ name, themeColor }) {
  return (
    <header className="bg-slate-900/80 backdrop-blur-sm border-b border-slate-800 py-8 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-2">
          Student Portfolio
        </h1>
        <p className="text-xl text-slate-400" style={{ color: themeColor }}>
          {name}
        </p>
      </div>
    </header>
  )
}

export default Header
