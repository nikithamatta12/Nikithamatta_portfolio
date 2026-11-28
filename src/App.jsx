import { useEffect, useState } from 'react'
import Nav from './components/layout/Nav'
import Footer from './components/layout/Footer'
import Marquee from './components/ui/Marquee'
import BackToTop from './components/effects/BackToTop'

import Hero from './sections/Hero/Hero'
import About from './sections/About/About'
import Experience from './sections/Experience/Experience'
import Skills from './sections/Skills/Skills'
import Projects from './sections/Projects/Projects'
import Education from './sections/Education/Education'
import Leadership from './sections/Leadership/Leadership'
import Contact from './sections/Contact/Contact'

// Saved choice wins; first visit defaults to the dark Midnight Teal theme.
const initialDark = () => {
  const saved = localStorage.getItem('theme')
  return saved ? saved === 'dark' : true
}

export default function App() {
  const [dark, setDark] = useState(initialDark)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <BackToTop />
      <Nav dark={dark} onToggleTheme={() => setDark((d) => !d)} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Marquee />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <Leadership />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
