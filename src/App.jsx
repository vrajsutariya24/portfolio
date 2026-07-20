import { useState } from 'react'
import Header from './components/Header'
import About from './components/About'
import Skills from './components/Skills'
import Footer from './components/Footer'

// ============================================
// PERSONALIZATION DATA
// Edit these values to customize the portfolio
// ============================================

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
]

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Header name={STUDENT_NAME} themeColor={THEME_COLOR} />
      <main className="max-w-4xl mx-auto px-6 py-8 space-y-12">
        <About />
        <Skills skillList={SKILL_LIST} />
      </main>
      <Footer name={STUDENT_NAME} />
    </div>
  )
}

export default App
