import { useEffect, useRef, useState } from 'react'
import Navbar        from './components/Navbar'
import Hero          from './components/Hero'
import About         from './components/About'
import Skills        from './components/Skills'
import Experience    from './components/Experience'
import Projects      from './components/Projects'
import Contact       from './components/Contact'
import Footer        from './components/Footer'
import ScrollProgress from './components/ScrollProgress'
import BackToTop     from './components/BackToTop'
import LoadingScreen from './components/LoadingScreen'
import './App.css'

function App() {
  const [loaded,  setLoaded]  = useState(false)
  const spotRef = useRef(null)

  useEffect(() => {
    let raf
    const move = (e) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        if (spotRef.current) {
          spotRef.current.style.transform =
            `translate(${e.clientX - 250}px, ${e.clientY - 250}px)`
        }
      })
    }
    window.addEventListener('mousemove', move, { passive: true })
    return () => { window.removeEventListener('mousemove', move); cancelAnimationFrame(raf) }
  }, [])

  return (
    <>
      {!loaded && <LoadingScreen onDone={() => setLoaded(true)} />}

      <div className={`app ${loaded ? 'app-visible' : ''}`}>
        <div ref={spotRef} className="cursor-spotlight" aria-hidden="true" />
        <div className="grain" aria-hidden="true" />

        <ScrollProgress />
        <Navbar />

        <main>
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Contact />
        </main>

        <Footer />
        <BackToTop />
      </div>
    </>
  )
}

export default App
