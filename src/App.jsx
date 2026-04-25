import React, { useState, useEffect } from 'react'
import IntroSequence from './components/IntroSequence'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Cinematic from './components/Cinematic'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [introComplete, setIntroComplete] = useState(false)
  const [showMain, setShowMain] = useState(false)

  useEffect(() => {
    const seen = sessionStorage.getItem('intro_seen')
    if (seen) {
      setIntroComplete(true)
      setShowMain(true)
    }
  }, [])

  const handleIntroComplete = () => {
    sessionStorage.setItem('intro_seen', 'true')
    setIntroComplete(true)
    setTimeout(() => setShowMain(true), 100)
  }

  return (
    <>
      {!introComplete && (
        <IntroSequence onComplete={handleIntroComplete} />
      )}
      {showMain && (
        <div className="main-portfolio" style={{
          animation: 'fadeInUp 0.8s ease forwards'
        }}>
          <Navbar />
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Cinematic />
          <Contact />
          <Footer />
        </div>
      )}
    </>
  )
}
