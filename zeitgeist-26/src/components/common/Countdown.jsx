import { useEffect, useState } from 'react'
import { SITE } from '../../data/site.js'

const UNITS = [
  ['Days', 86400000],
  ['Hours', 3600000],
  ['Minutes', 60000],
  ['Seconds', 1000],
]

/** Countdown to the fest. Renders nothing until an official start date exists. */
function Countdown() {
  const target = SITE.startDateISO ? new Date(SITE.startDateISO).getTime() : null
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    if (!target) return undefined
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [target])

  if (!target || target <= now) return null

  const diff = target - now
  const parts = UNITS.map(([label, ms], i) => ({
    label,
    // days are uncapped; smaller units wrap at the next unit up
    value: Math.floor((i === 0 ? diff : diff % UNITS[i - 1][1]) / ms),
  }))

  return (
    <section className="section section--tight" aria-label="Countdown to the fest">
      <div className="container grid-3" style={{ gridTemplateColumns: 'repeat(4, minmax(0, 1fr))' }}>
        {parts.map(({ label, value }) => (
          <div key={label} className="card glass" style={{ textAlign: 'center' }}>
            <p className="heading" style={{ fontVariantNumeric: 'tabular-nums' }}>
              {String(value).padStart(2, '0')}
            </p>
            <p className="muted">{label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Countdown
