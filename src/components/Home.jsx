import Header from './Header'
import About from './About'
import Skills from './Skills'
import Footer from './Footer'

/**
 * Home Component (Route: "/")
 * Main landing page with all portfolio content
 */

const STUDENT_NAME = 'Vraj Sutariya'
const THEME_COLOR = '#3b82f6'

const SKILL_LIST = [
  'JavaScript',
  'React',
  'HTML/CSS',
  'Node.js',
  'Git',
  'Python',
  'TailwindCSS',
  'MongoDB',
  'React Router',
]

function Home() {
  return (
    <div className="space-y-12">
      <Header name={STUDENT_NAME} themeColor={THEME_COLOR} />
      <About />
      <Skills skillList={SKILL_LIST} />
      <Footer name={STUDENT_NAME} />
    </div>
  )
}

export default Home
