import { useRef } from 'react'
import { useFestivalScene } from '../hooks/useFestivalScene.js'
import { usePageMeta } from '../hooks/usePageMeta.js'
import '../styles/festival.css'

/**
 * A home-page section on its own route (Events, Hackathon, Cultivo), with the
 * same 3D background and styling it had on the one-page home.
 * `profile` is the wave shape the scene used for this section on the home page.
 */
function SectionPage({ title, description, profile, children }) {
  const page = useRef(null)
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  useFestivalScene(page, !reducedMotion)
  usePageMeta(title, description)

  return (
    <div ref={page} className="festival-home festival-page">
      <div className="scene-backdrop" aria-hidden="true"><div className="scene-canvas" /></div>
      <div data-scene-profile={profile}>{children}</div>
    </div>
  )
}

export default SectionPage
