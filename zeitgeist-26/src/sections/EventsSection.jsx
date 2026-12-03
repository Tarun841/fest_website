import { useMemo, useState } from 'react'
import SectionHeader from '../components/common/SectionHeader.jsx'
import EventCard from '../components/common/EventCard/EventCard.jsx'
import { CATEGORIES, EVENTS } from '../data/events.js'
import styles from './blocks.module.css'

function EventsSection() {
  const [category, setCategory] = useState('all')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return EVENTS.filter(
      (e) =>
        (category === 'all' || e.category === category) &&
        (!q || e.title.toLowerCase().includes(q) || e.description.toLowerCase().includes(q)),
    )
  }, [category, query])

  return (
    <section className="section" id="events" aria-labelledby="events-title">
      <span className="ribbon-echo ribbon-echo--left" aria-hidden="true" />
      <div className="container" data-reveal>
        <SectionHeader
          id="events-title"
          eyebrow="Events & contests"
          title="12 activities, one carnival"
          lead="Technical events, contests, a flagship hackathon and Cultivo — find the ones that match your skills."
        />

        <div className={`${styles.filters} ${styles.mt}`} role="group" aria-label="Filter events">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`${styles.filter} glass ${category === c.id ? styles.filterActive : ''}`}
              aria-pressed={category === c.id}
              onClick={() => setCategory(c.id)}
            >
              {c.label}
            </button>
          ))}
          <label className="visually-hidden" htmlFor="event-search">
            Search events
          </label>
          <input
            id="event-search"
            type="search"
            className={`${styles.search} glass`}
            placeholder="Search by event name"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        {filtered.length === 0 ? (
          <p className={styles.empty}>No events match your search.</p>
        ) : (
          <div className="grid-3">
            {filtered.map((event) => (
              <EventCard key={event.slug} event={event} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default EventsSection
