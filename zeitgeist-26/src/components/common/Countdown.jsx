import { useEffect, useState } from 'react'
import { SITE } from '../../data/site.js'
import styles from './Countdown.module.css'

const UNITS = [
  ['Days', 86400000],
  ['Hours', 3600000],
  ['Minutes', 60000],
  ['Seconds', 1000],
]

/** One digit that rolls: the old value slides down and out as the new one slides in from above. */
function Digit({ d }) {
  const [cur, setCur] = useState(d)
  const [prev, setPrev] = useState(d)
  if (d !== cur) {
    setPrev(cur)
    setCur(d)
  }
  const rolling = prev !== cur
  return (
    <span className={styles.digit}>
      {rolling && <span key={`o${prev}${cur}`} className={styles.out}>{prev}</span>}
      <span key={cur} className={rolling ? styles.in : undefined}>{cur}</span>
    </span>
  )
}

/** Countdown to the fest. Renders nothing until an official start date exists. */
function Countdown() {
  const target = SITE.startDateISO ? new Date(SITE.startDateISO).getTime() : null
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    if (!target) return undefined
    let id
    // tick on the real second boundary so all digits change in step with the clock
    const tick = () => {
      setNow(Date.now())
      id = setTimeout(tick, 1000 - (Date.now() % 1000))
    }
    id = setTimeout(tick, 1000 - (Date.now() % 1000))
    return () => clearTimeout(id)
  }, [target])

  if (!target || target <= now) return null

  const diff = target - now
  const parts = UNITS.map(([label, ms], i) => ({
    label,
    // days are uncapped; smaller units wrap at the next unit up
    value: Math.floor((i === 0 ? diff : diff % UNITS[i - 1][1]) / ms),
  }))
  const d = parts[0].value, h = parts[1].value, m = parts[2].value

  return (
    <div className={styles.panel}>
      <p className={styles.caption}>The countdown to Zeitgeist</p>
      <div className={styles.countdown} role="timer" aria-label={`${d} days, ${h} hours, ${m} minutes to go`}>
        {parts.map(({ label, value }) => (
          <div key={label} className={styles.unit} aria-hidden="true">
            <div className={styles.cell}>
              <span className={styles.value}>
                {[...String(value).padStart(2, '0')].map((c, j, a) => <Digit key={a.length - j} d={c} />)}
              </span>
              <span className={styles.label}>{label}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Countdown
