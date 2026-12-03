import SectionHeader from '../components/common/SectionHeader.jsx'
import QuickFacts from '../components/common/QuickFacts/QuickFacts.jsx'
import RegisterButton from '../components/common/RegisterButton.jsx'
import EventIcon from '../components/common/EventIcon.jsx'
import { TBA } from '../data/site.js'
import styles from './blocks.module.css'

const CATEGORIES = [
  { title: 'Solo Dance', text: 'One performer, one stage — classical, folk, contemporary or freestyle.' },
  { title: 'Group Dance', text: 'A choreographed group performance that tells a story through movement.' },
]

const GUIDELINES = [
  'Performances must stay within the allotted time slot.',
  'Music tracks are submitted in advance in the requested format.',
  'Costumes and props must be stage-safe; content suitable for a general audience.',
]

function CultivoSection() {
  return (
    <section className="section" id="cultivo" aria-labelledby="cultivo-title">
      <span className="ribbon-echo ribbon-echo--left" aria-hidden="true" />
      <div className="container" data-reveal>
        <div className={`${styles.spotlight} ${styles.spotlightMagenta} glass`}>
          <div className={styles.spotlightGlow} aria-hidden="true" />
          <div className={styles.split}>
            <div>
              <SectionHeader
                id="cultivo-title"
                eyebrow="Cultural fest"
                title="Cultivo"
                lead="Our vibrant cultural fest where participants express themselves through captivating solo and group dance performances — celebrating rhythm, creativity and the joy of dance."
              />
              <div className="actions">
                <RegisterButton />
              </div>
            </div>
            <div className={styles.stack}>
              {CATEGORIES.map((c) => (
                <article key={c.title} className={`card glass ${styles.iconCard}`}>
                  <span className={styles.iconBadge} aria-hidden="true">
                    <EventIcon name="dance" size={22} />
                  </span>
                  <div>
                    <h3>{c.title}</h3>
                    <p>{c.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className={`${styles.split} ${styles.mt}`}>
            <div>
              <h3 className={styles.blockTitle}>Rules & format</h3>
              <ul className="list">
                {GUIDELINES.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <p className="note">
                Duration, auditions and prizes: <span className="tba">{TBA}</span>
              </p>
            </div>
            <QuickFacts
              items={[
                { label: 'Date', value: null },
                { label: 'Stage', value: null },
                { label: 'Team size', value: null },
                { label: 'Fee', value: null },
              ]}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default CultivoSection
