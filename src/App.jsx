import { BrowserRouter, Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import Home from './components/Home'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Todo from './components/Todo'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-950 text-slate-100">
        <NavBar />
        <main className="max-w-4xl mx-auto px-6 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:username" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/todos" element={<Todo />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
