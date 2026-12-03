import { useEffect, useRef, useState } from 'react'
import Hero from '../sections/Hero/Hero.jsx'
import Countdown from '../components/common/Countdown.jsx'
import AboutSection from '../sections/AboutSection.jsx'
import EventsSection from '../sections/EventsSection.jsx'
import HackathonSection from '../sections/HackathonSection.jsx'
import CultivoSection from '../sections/CultivoSection.jsx'
import UpdatesSection from '../sections/UpdatesSection.jsx'
import PeopleSection from '../sections/PeopleSection.jsx'
import ContactSection from '../sections/ContactSection.jsx'
import { usePageMeta } from '../hooks/usePageMeta.js'
import '../styles/festival.css'

function Chapter({ profile, children }) {
  return (
    <div data-scene-profile={profile}>
      {children}
    </div>
  )
}

/** The whole fest on one continuous page; the navbar scrolls between sections. */
function HomePage() {
  const page = useRef(null)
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
    if (reducedMotion) return
    const element = page.current
    let cancelled = false
    let dispose
    import('../scene/festivalScene.js').then(({ createFestivalScene }) => {
      if (!cancelled) dispose = createFestivalScene(element)
    }).catch((error) => console.warn('Festival scene unavailable', error))
    return () => {
      cancelled = true
      dispose?.()
    }
  }, [reducedMotion])

  usePageMeta(
    null,
    'ZEITGEIST’26 — A National-Level Technical Carnival by the Department of CSE, UCEK, JNTUK Kakinada. Events, contests, hackathon and Cultivo.',
  )

  return (
    <div ref={page} className="festival-home">
      <div className="scene-backdrop" aria-hidden="true"><div className="scene-canvas" /></div>
      <Hero />
      <Countdown />
      <Chapter profile={0}><AboutSection /></Chapter>
      <Chapter profile={1}><EventsSection /></Chapter>
      <Chapter profile={4}><HackathonSection /></Chapter>
      <Chapter profile={2}><CultivoSection /></Chapter>
      <Chapter profile={5}><UpdatesSection /></Chapter>
      <Chapter profile={3}><PeopleSection /></Chapter>
      <Chapter profile={6}><ContactSection /></Chapter>
    </div>
  )
}

export default HomePage
