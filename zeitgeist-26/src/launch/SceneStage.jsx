import { useRef } from 'react'
import { useFestivalScene } from '../hooks/useFestivalScene.js'
import '../styles/festival.css'
import styles from './SceneStage.module.css'

/**
 * Full-screen stage with the website's own 3D ribbon background (the hero
 * ribbon of the home page), for the Coming Soon and launch screens.
 * With reduced motion the static gradient backdrop shows instead.
 */
function SceneStage({ className = '', children }) {
  const page = useRef(null)
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  useFestivalScene(page, !reducedMotion)

  return (
    <main ref={page} className={`${styles.stage} ${className}`} data-scene-hero="">
      <div className="scene-backdrop" aria-hidden="true"><div className="scene-canvas" /></div>
      {/* calm, darker field behind the centred text */}
      <div className={styles.focus} aria-hidden="true" />
      {children}
    </main>
  )
}

export default SceneStage
