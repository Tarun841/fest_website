import '@fontsource-variable/unbounded'
import '@fontsource-variable/manrope'
import { startTransition, useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Logo from '../components/common/Logo/Logo.jsx'
import SceneStage from './SceneStage.jsx'
import { forgetLaunch } from './siteMode.js'
import styles from './LaunchPage.module.css'

// launch sequence timing (ms)
const CLEAR = 500 // the launch screen fades away
const COUNT_FROM = 10 // the countdown runs 10, 9, … 1
const TICK = 1000 // how long each number stays
const FADE = 450 // the last number fades before the website opens

/**
 * /launch — the inauguration screen. "Launch Website" clears the screen and
 * counts down from 10 to 1. Then onLaunch opens the site in this browser and the
 * home page opens with its splash screen (shown once) before the website.
 * /launch?reset forgets an earlier launch.
 */
function LaunchPage({ onLaunch, onReset }) {
  const navigate = useNavigate()
  const { search } = useLocation()
  const [phase, setPhase] = useState('idle') // idle → counting → done
  const [count, setCount] = useState(null)
  const timers = useRef([])

  useEffect(() => {
    if (new URLSearchParams(search).has('reset')) {
      forgetLaunch()
      onReset?.()
      navigate('/launch', { replace: true })
    }
  }, [search, navigate, onReset])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const at = (ms, action) => timers.current.push(setTimeout(action, ms))

  const launch = () => {
    if (phase !== 'idle') return
    // start downloading the website now, so it is ready when the countdown ends
    import('../FestRoutes.jsx')
    import('../scene/festivalScene.js')
    setPhase('counting')
    for (let i = 0; i < COUNT_FROM; i++) at(CLEAR + i * TICK, () => setCount(COUNT_FROM - i))
    const end = CLEAR + COUNT_FROM * TICK
    at(end, () => setPhase('done'))
    // A transition keeps this screen up until the website has loaded, so there is
    // no blank gap: the home page's splash is the only one shown.
    at(end + FADE, () => startTransition(() => {
      onLaunch()
      navigate('/', { replace: true, state: { fromLaunch: true } })
    }))
  }

  return (
    <SceneStage className={`${styles.page} ${phase === 'idle' ? '' : styles[phase]}`}>
      <section className={styles.hero} aria-hidden={phase !== 'idle'}>
        <Logo className={styles.shield} glow={false} title="ZEITGEIST'26 shield" />
        <h1 className={styles.title}>
          ZEITGEIST<span className={styles.yr}>’26</span>
        </h1>
        <p className={styles.tagline}>Code. Create. Connect.</p>
        <button className={styles.launch} type="button" onClick={launch} disabled={phase !== 'idle'}>
          Launch Website
        </button>
        <p className={styles.date}>22 &amp; 23 December 2026</p>
      </section>

      <div className={styles.countdown} role="timer" aria-live="assertive" aria-atomic="true">
        {count !== null && <span key={count} className={styles.num}>{count}</span>}
      </div>
    </SceneStage>
  )
}

export default LaunchPage
