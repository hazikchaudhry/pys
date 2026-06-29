import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import Team from './pages/Team'
import { useLenis } from './hooks/useLenis'

const displayFont = { fontFamily: "'Cormorant Garamond', Georgia, serif" }

function Inner() {
  useLenis()
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/team" element={<Team />} />
      </Routes>
      <footer className="border-t border-rule px-8 py-10">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <span style={displayFont} className="text-xl font-light tracking-widest text-ink">
            Pakistan Youth Society
          </span>
          <span className="text-xs tracking-widest text-muted uppercase">
            &copy; {new Date().getFullYear()} &mdash; All rights reserved
          </span>
        </div>
      </footer>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Inner />
    </BrowserRouter>
  )
}
