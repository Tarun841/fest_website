import { useMemo } from 'react'
import { useOutletContext } from 'react-router-dom'
import SectionHeader from '../components/common/SectionHeader.jsx'
import EventCard from '../components/common/EventCard/EventCard.jsx'
import { CATEGORIES, EVENTS } from '../data/events.js'
import styles from './blocks.module.css'

const groups = [
  { id: 'special', label: 'Flagship programs' },
  { id: 'event', label: 'Technical events' },
  { id: 'contest', label: 'Contests' },
]

function EventsSection() {
  const { eventFilters: { category, query }, setEventFilters } = useOutletContext()

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return EVENTS.filter(
      (e) =>
        (category === 'all' || e.category === category) &&
        (!q || e.title.toLowerCase().includes(q) || e.description.toLowerCase().includes(q)),
    )
  }, [category, query])

  return (
    <section className="section" id="events" aria-labelledby="events-title" data-category={category}>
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
              onClick={() => setEventFilters((filters) => ({ ...filters, category: c.id }))}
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
            onChange={(event) => {
              const query = event.target.value
              setEventFilters((filters) => ({ ...filters, query }))
            }}
          />
        </div>

        <p className={styles.eventResults} role="status">
          {filtered.length} {filtered.length === 1 ? 'activity' : 'activities'}
        </p>
        {filtered.length === 0 ? (
          <p className={styles.empty}>No events match your search.</p>
        ) : groups.map(({ id, label }) => {
          const entries = filtered.filter((event) => event.category === id)
          if (!entries.length) return null
          return (
            <div className={styles.eventGroup} key={`${category}-${id}`}>
              <h3 className={styles.eventGroupTitle} id={`event-group-${id}`}>{label}</h3>
              <div className={styles.eventGrid} aria-labelledby={`event-group-${id}`}>
                {entries.map((event, index) => <EventCard key={event.slug} event={event} index={index} />)}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default EventsSection
