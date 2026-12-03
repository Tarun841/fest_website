import { useEffect, useState } from 'react'
import Navbar from './components/layout/Navbar/Navbar.jsx'
import Hero from './sections/Hero/Hero.jsx'
import Festival from './sections/Festival.jsx'
import { useDesignScale } from './hooks/useDesignScale.js'
import './styles/festival.css'

function App() {
  useDesignScale()
  const [motion, setMotion] = useState(true)
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReducedMotion(preference.matches)
    preference.addEventListener('change', sync)
    return () => preference.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    const page = document.querySelector('main')
    if (!motion || reducedMotion) return

    let cancelled = false
    let dispose
    import('./scene/festivalScene.js').then(({ createFestivalScene }) => {
      if (!cancelled) dispose = createFestivalScene(page)
    }).catch((error) => console.warn('Festival scene unavailable', error))

    return () => {
      cancelled = true
      dispose?.()
    }
  }, [motion, reducedMotion])

  return (
    <>
      <Navbar />
      <main>
        <div className="scene-backdrop" aria-hidden="true"><div className="scene-canvas" /></div>
        <Hero />
        <Festival />
        <button className="motion-control" type="button" onClick={() => setMotion(!motion)} aria-pressed={!motion}>
          Static view
        </button>
      </main>
    </>
  )
}

export default App
