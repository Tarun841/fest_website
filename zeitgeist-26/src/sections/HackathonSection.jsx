import SectionHeader from '../components/common/SectionHeader.jsx'
import QuickFacts from '../components/common/QuickFacts/QuickFacts.jsx'
import Notice from '../components/common/Notice.jsx'
import RegisterButton from '../components/common/RegisterButton.jsx'
import EventIcon from '../components/common/EventIcon.jsx'
import { TBA } from '../data/site.js'
import styles from './blocks.module.css'

// Stage names only; dates and times stay TBA until approved.
const TIMELINE = ['Registration', 'Kick-off', 'Build period', 'Submission', 'Evaluation', 'Results']

// General guidance; the brief forbids inventing duration, domains or problem statements.
const GUIDELINES = [
  'Projects are built during the hackathon; previously built work is not accepted.',
  'Open-source libraries and public APIs may be used with credit.',
  'Every team presents a working demo, its source code and a short explanation.',
]

const CRITERIA = ['Innovation', 'Technical depth', 'Impact', 'Presentation']

function HackathonSection() {
  return (
    <section className="section" id="hackathon" aria-labelledby="hackathon-title">
      <span className="ribbon-echo ribbon-echo--right" aria-hidden="true" />
      <div className="container" data-reveal>
        <div className={`${styles.spotlight} glass`}>
          <div className={styles.spotlightGlow} aria-hidden="true" />
          <div className={styles.split}>
            <div>
              <SectionHeader
                id="hackathon-title"
                eyebrow="Flagship event"
                title="Hackathon"
                lead="Technology is reshaping the way we work, communicate and solve everyday challenges. Team up, pick a problem and build a solution that matters."
              />
              <div className="actions">
                <RegisterButton>Register Team</RegisterButton>
              </div>
            </div>
            <div className={styles.stack}>
              <Notice title="Theme, tracks & problem statements">
                The official theme, domains and problem statements will be published here once approved.
              </Notice>
              <QuickFacts
                items={[
                  { label: 'Date', value: null },
                  { label: 'Duration', value: null },
                  { label: 'Team size', value: null },
                  { label: 'Prize pool', value: null },
                ]}
              />
            </div>
          </div>

          <h3 className={`${styles.blockTitle} ${styles.mt}`}>Timeline</h3>
          <ol className={styles.timeline}>
            {TIMELINE.map((stage) => (
              <li key={stage}>
                <strong>{stage}</strong>
                <span className="tba">{TBA}</span>
              </li>
            ))}
          </ol>

          <div className={`${styles.split} ${styles.mt}`}>
            <div>
              <h3 className={styles.blockTitle}>Rules & submission</h3>
              <ul className="list">
                {GUIDELINES.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className={styles.blockTitle}>Judging criteria</h3>
              <ul className={styles.tags}>
                {CRITERIA.map((c) => (
                  <li key={c} className="glass">
                    <EventIcon name="rocket" size={16} />
                    {c}
                  </li>
                ))}
              </ul>
              <p className="note">
                Judges, mentors, awards and certificates: <span className="tba">{TBA}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HackathonSection
