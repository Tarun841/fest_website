import { useEffect, useRef, useState } from 'react'
import { SITE } from '../../data/site.js'
import styles from './Countdown.module.css'

const LABELS = ['Months', 'Days', 'Hours', 'Minutes', 'Seconds']

/** Same day-of-month, `months` later; clamps to the month's last day (Jan 31 + 1 → Feb 28). */
function addMonths(date, months) {
  const d = new Date(date)
  const day = d.getDate()
  d.setDate(1)
  d.setMonth(d.getMonth() + months)
  d.setDate(Math.min(day, new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate()))
  return d
}

/** Calendar months first, then days / hours / minutes / seconds of what remains. */
function breakdown(now, target) {
  const from = new Date(now)
  const to = new Date(target)
  let months = (to.getFullYear() - from.getFullYear()) * 12 + to.getMonth() - from.getMonth()
  let anchor = addMonths(from, months)
  while (months > 0 && anchor > to) anchor = addMonths(from, --months)
  let rest = Math.floor((to - anchor) / 1000)
  const seconds = rest % 60
  rest = Math.floor(rest / 60)
  const minutes = rest % 60
  rest = Math.floor(rest / 60)
  return [months, Math.floor(rest / 24), rest % 24, minutes, seconds]
}

const pad = (n) => String(n).padStart(2, '0')

/** One digit: when it changes, the new one drops in from above (as in the reference timer). */
function Digit({ value }) {
  return (
    <span className={styles.digit}>
      <span key={value} className={styles.glyph}>{value}</span>
    </span>
  )
}

/**
 * Countdown strip under the navbar: MONTHS : DAYS : HOURS : MINUTES : SECONDS.
 * As the hero scrolls away the strip lifts, tightens and fades (scroll-linked).
 * Renders nothing until an official start date exists, or once it has passed.
 */
function Countdown() {
  const target = SITE.startDateISO ? new Date(SITE.startDateISO).getTime() : null
  const [now, setNow] = useState(() => Date.now())
  const strip = useRef(null)

  // tick on each whole second so every unit rolls over in step with the clock
  useEffect(() => {
    if (!target) return undefined
    let id
    const tick = () => {
      setNow(Date.now())
      id = setTimeout(tick, 1000 - (Date.now() % 1000) + 5)
    }
    id = setTimeout(tick, 1000 - (Date.now() % 1000) + 5)
    return () => clearTimeout(id)
  }, [target])

  // scroll progress (0 at the top → 1 once ~60% of the viewport is scrolled)
  useEffect(() => {
    const el = strip.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    let raf = 0
    const update = () => {
      raf = 0
      const p = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.6)))
      el.style.setProperty('--scroll', p.toFixed(4))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [target])

  if (!target || target <= now) return null

  const values = breakdown(now, target)
  const dateText = new Date(target).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Kolkata',
  })

  return (
    // docked at the top of the page, between the navbar and the hero, without
    // taking space in the layout: the hero stays exactly as designed
    <div className={styles.dock}>
      <div ref={strip} className={styles.strip} role="timer" aria-label={`Countdown to ${SITE.name}, ${dateText}`}>
        {values.map((value, i) => (
          <div key={LABELS[i]} className={styles.unitWrap} style={{ '--i': i }}>
            {i > 0 && <span className={styles.colon} aria-hidden="true">:</span>}
            <div className={styles.unit}>
              <span className={styles.value} aria-hidden="true">
                {pad(value).split('').map((d, k) => <Digit key={k} value={d} />)}
              </span>
              <span className="visually-hidden">{value} </span>
              <span className={styles.label}>{LABELS[i]}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Countdown
