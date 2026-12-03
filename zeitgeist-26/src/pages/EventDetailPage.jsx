import { Link, Navigate, useLocation, useNavigate, useParams } from 'react-router-dom'
import PageHeader from '../components/common/PageHeader/PageHeader.jsx'
import QuickFacts from '../components/common/QuickFacts/QuickFacts.jsx'
import Notice from '../components/common/Notice.jsx'
import CtaBanner from '../components/common/CtaBanner/CtaBanner.jsx'
import Button from '../components/common/Button/Button.jsx'
import RegisterButton from '../components/common/RegisterButton.jsx'
import NotFoundPage from './NotFoundPage.jsx'
import { CATEGORY_LABEL, getEvent } from '../data/events.js'
import { SITE, TBA } from '../data/site.js'
import { usePageMeta } from '../hooks/usePageMeta.js'
import styles from '../sections/blocks.module.css'

/** One reusable template for every regular event and contest. */
function EventDetailPage() {
  const { slug } = useParams()
  const { state } = useLocation()
  const navigate = useNavigate()
  const event = getEvent(slug)
  usePageMeta(event?.title ?? 'Event not found', event?.description)

  if (!event) return <NotFoundPage />
  // Special activities have their own dedicated pages
  if (event.page) return <Navigate to={event.page} replace />

  const f = event.facts
  return (
    <div className="event-detail">
      <PageHeader eyebrow={CATEGORY_LABEL[event.category]} title={event.title} lead={event.pitch}>
        <RegisterButton url={event.registrationUrl} />
        <Button to="/#events" variant="outline" onClick={(click) => {
          if (!state?.fromEvents || click.button !== 0 || click.metaKey || click.ctrlKey || click.shiftKey || click.altKey) return
          click.preventDefault()
          navigate(-1)
        }}>
          ← All events
        </Button>
      </PageHeader>

      <section className="section section--tight" aria-labelledby="facts">
        <div className="container" data-reveal>
          <h2 id="facts" className={styles.blockTitle}>
            Quick facts
          </h2>
          <QuickFacts
            items={[
              { label: 'Date & time', value: f.date },
              { label: 'Venue', value: f.venue },
              { label: 'Duration', value: f.duration },
              { label: 'Team size', value: f.teamSize },
              { label: 'Fee', value: f.fee },
              { label: 'Registration', value: event.status === 'open' ? 'Open' : 'Opening soon' },
            ]}
          />
        </div>
      </section>

      <section className="section">
        <div className={`container ${styles.split}`}>
          <div className={styles.stack} data-reveal>
            <article className="card glass">
              <h3>About the event</h3>
              <p>{event.about}</p>
            </article>
            <article className="card glass">
              <h3>Eligibility & requirements</h3>
              <ul className="list">
                {event.eligibility.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <h3 className={styles.mt}>What to bring</h3>
              <ul className="list">
                {event.bring.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </article>
          </div>

          <div className={styles.stack} data-reveal>
            <article className="card glass">
              <h3>Rounds & format</h3>
              <ul className="list">
                {event.format.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <h3 className={styles.mt}>General rules</h3>
              <ul className="list">
                {event.rules.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </article>
            <article className="card glass">
              <h3>Judging & prizes</h3>
              <ul className="list">
                {event.judging.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <p className="note">
                Prizes and certificates: <span className="tba">{TBA}</span>
              </p>
            </article>
          </div>
        </div>
        <div className="container">
          <p className="note">
            The format and rules above are a general guide. The official rulebook will be published before the event.
          </p>
        </div>
      </section>

      <section className="section section--tight">
        <div className={`container ${styles.split}`} data-reveal>
          <Notice title="Coordinators">
            Event coordinators will be announced soon. Until then, write to{' '}
            <a className={styles.link} href={`mailto:${SITE.email}`}>
              {SITE.email}
            </a>{' '}
            with “{event.title}” in the subject.
          </Notice>
          <CtaBanner
            title="Registration"
            text="The registration deadline and link will be announced. Every Register button will point to the official form once it opens."
          >
            <RegisterButton url={event.registrationUrl} />
            <Link to="/#faqs" className={styles.link} style={{ alignSelf: 'center' }}>
              Registration FAQs
            </Link>
          </CtaBanner>
        </div>
      </section>
    </div>
  )
}

export default EventDetailPage
