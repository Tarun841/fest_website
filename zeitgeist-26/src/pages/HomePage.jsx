import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useLocation } from 'react-router-dom'
import Hero from '../sections/Hero/Hero.jsx'
import Logo from '../components/common/Logo/Logo.jsx'
import AboutSection from '../sections/AboutSection.jsx'
import UpdatesSection from '../sections/UpdatesSection.jsx'
import PeopleSection from '../sections/PeopleSection.jsx'
import ContactSection from '../sections/ContactSection.jsx'
import { usePageMeta } from '../hooks/usePageMeta.js'
import { useFestivalScene } from '../hooks/useFestivalScene.js'
import { SITE } from '../data/site.js'
import '../styles/festival.css'

let hasOpenedHome = false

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
  // arriving from /launch: always open with the splash screen, held a little longer
  const fromLaunch = Boolean(useLocation().state?.fromLaunch)
  const [intro, setIntro] = useState(() => {
    const { hash } = window.location
    if (fromLaunch && !reducedMotion) return 'loading'
    return !hasOpenedHome && !reducedMotion && (!hash || hash === '#home') ? 'loading' : 'hidden'
  })

  useEffect(() => {
    hasOpenedHome = true
  }, [])

  useEffect(() => {
    if (intro !== 'loading' || reducedMotion) return

    const element = page.current
    const beganAt = performance.now()
    const minimumShown = fromLaunch ? 1600 : 600
    const reveal = () => setIntro('leaving')
    let revealTimer
    const onReady = () => {
      if (revealTimer === undefined && element.hasAttribute('data-scene-ready')) {
        revealTimer = window.setTimeout(reveal, Math.max(0, minimumShown - (performance.now() - beganAt)))
      }
    }
    const observer = new MutationObserver(onReady)
    observer.observe(element, { attributes: true, attributeFilter: ['data-scene-ready'] })
    onReady()
    const timeout = window.setTimeout(reveal, 3500)

    return () => {
      observer.disconnect()
      window.clearTimeout(revealTimer)
      window.clearTimeout(timeout)
    }
  }, [intro, reducedMotion, fromLaunch])

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => {
      setReducedMotion(preference.matches)
      if (preference.matches) setIntro('hidden')
    }
    preference.addEventListener('change', sync)
    return () => preference.removeEventListener('change', sync)
  }, [])

  useFestivalScene(page, !reducedMotion)

  usePageMeta(
    null,
    'ZEITGEIST’26 — A National-Level Technical Carnival by the Department of CSE, UCEK, JNTUK Kakinada.',
  )

  return (
    <>
      {intro !== 'hidden' && createPortal(
        <div
          className="festival-intro"
          data-phase={intro}
          aria-hidden="true"
          onAnimationEnd={(event) => {
            if (event.target === event.currentTarget && intro === 'leaving') setIntro('hidden')
          }}
        >
          <div className="festival-intro__brand">
            <Logo variant="mark" title="" />
            <span>{SITE.name}</span>
            <div className="festival-intro__track" />
          </div>
        </div>,
        document.body,
      )}
      <div ref={page} className="festival-home" data-intro-loading={intro === 'loading' || undefined}>
        <div className="scene-backdrop" aria-hidden="true"><div className="scene-canvas" /></div>
        <Hero />
        <Chapter profile={0}><AboutSection /></Chapter>
        <Chapter profile={5}><UpdatesSection /></Chapter>
        <Chapter profile={3}><PeopleSection /></Chapter>
        <Chapter profile={6}><ContactSection /></Chapter>
      </div>
    </>
  )
}

export default HomePage
