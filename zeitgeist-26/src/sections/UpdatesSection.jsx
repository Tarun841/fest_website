import SectionHeader from '../components/common/SectionHeader.jsx'
import Notice from '../components/common/Notice.jsx'
import { SITE } from '../data/site.js'
import styles from './blocks.module.css'

function UpdatesSection() {
  return (
    <section className="section" id="schedule" aria-labelledby="schedule-title">
      <div className="container" data-reveal>
        <div className={styles.schedulePanel}>
          <SectionHeader
            id="schedule-title"
            eyebrow="Schedule"
            title="Two days of discovery."
            lead={SITE.dates}
          />
          <Notice title="Programme coming soon">
            Event timings and room locations will be published here once confirmed.
          </Notice>
        </div>
        <p id="gallery" className={styles.galleryNote}>
          <strong>Memories of Zeitgeist</strong>
          Photographs and the aftermovie from previous editions will appear here once approved for publication.
        </p>
      </div>
    </section>
  )
}

export default UpdatesSection
