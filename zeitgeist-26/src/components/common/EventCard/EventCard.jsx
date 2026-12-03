import { Link } from 'react-router-dom'
import EventIcon from '../EventIcon.jsx'
import { CATEGORY_LABEL, eventLink } from '../../../data/events.js'
import styles from './EventCard.module.css'

/** Event card: artwork, title, category, short description, View details. */
function EventCard({ event }) {
  return (
    <article className={`${styles.card} glass`}>
      <div className={`${styles.art} ${styles[event.category]}`} aria-hidden="true">
        <span className={styles.iconRing}>
          <EventIcon name={event.icon} size={34} />
        </span>
      </div>
      <p className={styles.category}>{CATEGORY_LABEL[event.category]}</p>
      <h3 className={styles.title}>{event.title}</h3>
      <p className={styles.desc}>{event.description}</p>
      <Link to={eventLink(event)} className={styles.link}>
        View details <span aria-hidden="true">›</span>
        {/* stretch the link over the whole card */}
        <span className={styles.cover} />
      </Link>
    </article>
  )
}

export default EventCard
