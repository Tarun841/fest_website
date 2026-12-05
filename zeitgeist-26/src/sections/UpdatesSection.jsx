import SectionHeader from '../components/common/SectionHeader.jsx'
import Notice from '../components/common/Notice.jsx'
import { SITE } from '../data/site.js'
import styles from './blocks.module.css'

// Approved programme: [{ day, start, end, title, slug, venue }]
const PROGRAMME = []
// Permission-cleared media only: [{ src, alt, caption, year, category }]
const MEDIA = []

/** Schedule + Gallery side by side, each with its own anchor. */
function UpdatesSection() {
  return (
    <section className="section" aria-label="Schedule and gallery">
      <div className={`container ${styles.split} ${styles.updatesGrid}`}>
        <div id="schedule" className={styles.column} data-reveal>
          <SectionHeader eyebrow="Schedule" title="Fest schedule" />
          {PROGRAMME.length === 0 && (
            <Notice title="Schedule to be announced">
              <strong className={styles.scheduleDate}>{SITE.dates}</strong>
              Day-wise timings and venues will be published here once approved.
            </Notice>
          )}
        </div>
        <div id="gallery" className={styles.column} data-reveal>
          <SectionHeader eyebrow="Gallery" title="Memories of Zeitgeist" />
          {MEDIA.length === 0 && (
            <Notice title="Gallery coming soon">
              Official photographs and the aftermovie from previous editions will appear here once approved for
              publication.
            </Notice>
          )}
        </div>
      </div>
    </section>
  )
}

export default UpdatesSection
