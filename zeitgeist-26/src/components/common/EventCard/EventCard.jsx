import { Link } from 'react-router-dom'
import EventIcon from '../EventIcon.jsx'
import { CATEGORY_LABEL, eventLink } from '../../../data/events.js'
import styles from './EventCard.module.css'

// Spotlight follows the pointer (CSS custom properties; no re-render)
const trackPointer = (e) => {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}

/** Event card: artwork, title, category, short description, View details. */
function EventCard({ event, index = 0 }) {
  return (
    <article className={`${styles.card} ${styles[event.category]} glass event-result`}
      style={{ '--event-delay': `${Math.min(index, 5) * 28}ms` }} onPointerMove={trackPointer}>
      <span className={styles.spotlight} aria-hidden="true" />
      <div className={styles.header}>
        <span className={styles.icon} aria-hidden="true"><EventIcon name={event.icon} size={24} /></span>
        <div>
          <p className={styles.category}>{CATEGORY_LABEL[event.category]}</p>
          <h4 className={styles.title}>{event.title}</h4>
        </div>
      </div>
      <p className={styles.desc}>{event.description}</p>
      <Link to={eventLink(event)} state={event.page ? undefined : { fromEvents: true }}
        className={styles.link} aria-label={`View details for ${event.title}`}>
        View details{' '}
        <span className={styles.arrow} aria-hidden="true">
          →
        </span>
        {/* stretch the link over the whole card */}
        <span className={styles.cover} />
      </Link>
    </article>
  )
}

export default EventCard
