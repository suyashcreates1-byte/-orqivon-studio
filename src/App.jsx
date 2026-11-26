import { useState, useEffect, Suspense, lazy } from 'react'
import './App.css'
import { useScrollReveal } from './hooks/useScrollReveal'
import Cursor   from './components/Cursor'
import Navbar   from './components/Navbar'
import Hero     from './components/Hero'
import Intro    from './components/Intro'
import Services from './components/Services'
import Work     from './components/Work'
import Studio   from './components/Studio'
import Process  from './components/Process'
import Ambition from './components/Ambition'
import Contact  from './components/Contact'
import Footer   from './components/Footer'

const AurellePage = lazy(() => import('./projects/aurelle/AurellePage'))
const SynoraPage  = lazy(() => import('./projects/synora/SynoraPage'))

function getActiveProject() {
  if (typeof window === 'undefined') return null
  const { hash, pathname } = window.location
  if (hash === '#/work/aurelle' || pathname === '/work/aurelle') return 'aurelle'
  if (hash === '#/work/synora'  || pathname === '/work/synora')  return 'synora'
  return null
}

function OrqivonHome() {
  useScrollReveal()

  useEffect(() => {
    document.body.style.overflow = ''
  }, [])

  return (
    <>
      {/* Film grain noise overlay */}
      <div className="noise" aria-hidden="true" />

      {/* Premium cursor (pointer devices only) */}
      <Cursor />

      {/* Navigation */}
      <Navbar />

      {/* Page sections */}
      <main>
        <Hero />
        <Intro />
        <Services />
        <Work />
        <Studio />
        <Process />
        <Ambition />
        <Contact />
      </main>

      <Footer />
    </>
  )
}

export default function App() {
  const [activeProject, setActiveProject] = useState(getActiveProject)

  useEffect(() => {
    const syncRoute = () => setActiveProject(getActiveProject())
    window.addEventListener('hashchange', syncRoute)
    window.addEventListener('popstate', syncRoute)
    return () => {
      window.removeEventListener('hashchange', syncRoute)
      window.removeEventListener('popstate', syncRoute)
    }
  }, [])

  const handleBackToOrqivon = () => {
    const { pathname } = window.location
    if (pathname === '/work/aurelle' || pathname === '/work/synora') {
      window.history.pushState(null, '', '/#work')
    } else {
      window.location.hash = '#work'
    }
    setActiveProject(null)
    requestAnimationFrame(() => {
      setTimeout(() => {
        document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' })
      }, 60)
    })
  }

  if (activeProject === 'aurelle') {
    return (
      <Suspense fallback={<div style={{ minHeight: '100vh', background: '#141210' }} />}>
        <AurellePage onBackToOrqivon={handleBackToOrqivon} />
      </Suspense>
    )
  }

  if (activeProject === 'synora') {
    return (
      <Suspense fallback={<div style={{ minHeight: '100vh', background: '#090c14' }} />}>
        <SynoraPage onBackToOrqivon={handleBackToOrqivon} />
      </Suspense>
    )
  }

  return <OrqivonHome />
}
