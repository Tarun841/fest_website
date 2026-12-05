import { useMemo } from 'react'
import { useOutletContext } from 'react-router-dom'
import SectionHeader from '../components/common/SectionHeader.jsx'
import EventCard from '../components/common/EventCard/EventCard.jsx'
import { CATEGORIES, EVENTS } from '../data/events.js'
import { SITE } from '../data/site.js'
import styles from './blocks.module.css'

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
      <div className="container">
        <div data-reveal>
          <SectionHeader
            id="events-title"
            eyebrow="Events & contests"
            title="12 activities, one carnival"
            lead={`Explore technical events, contests, the flagship hackathon and Cultivo across ${SITE.dates}.`}
          />
        </div>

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
        <div data-reveal>
          {filtered.length === 0 ? (
            <p className={styles.empty}>No events match your search.</p>
          ) : (
            <div key={category} className={`${styles.eventGrid} content-enter`}>
              {filtered.map((event) => <EventCard key={event.slug} event={event} />)}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default EventsSection
