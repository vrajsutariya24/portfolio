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
    <div className="bg-slate-900/80 backdrop-blur-sm border border-slate-800 rounded-xl p-8">
      <h1 className="text-4xl font-bold text-white mb-2">
        Student Portfolio
      </h1>
      <p className="text-xl text-primary-400">
        {name}
      </p>
      <p className="text-slate-400 mt-2">
        B.Tech AIML | 3rd Year | CHARUSAT
      </p>
    </div>
  )
}

export default Header
