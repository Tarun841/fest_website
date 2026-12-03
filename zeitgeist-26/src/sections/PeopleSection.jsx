import SectionHeader from '../components/common/SectionHeader.jsx'
import ProfileCard from '../components/common/ProfileCard/ProfileCard.jsx'
import Button from '../components/common/Button/Button.jsx'
import { TEAM_GROUPS } from '../data/team.js'
import { SITE } from '../data/site.js'
import styles from './blocks.module.css'

// Confirmed sponsors only (with permission): [{ name, logo, url, tier }]
const SPONSORS = []

/** Team + Sponsors side by side, each with its own anchor. */
function PeopleSection() {
  const subject = encodeURIComponent('Sponsorship enquiry — ZEITGEIST’26')
  return (
    <section className="section" aria-label="Team and sponsors">
      <span className="ribbon-echo ribbon-echo--right" aria-hidden="true" />
      <div className={`container ${styles.split}`} data-reveal>
        <div id="team" className={styles.column}>
          <SectionHeader eyebrow="Team" title="Meet the organisers" />
          <div className={styles.stack}>
            {TEAM_GROUPS.flatMap((group) =>
              group.members.map((m) => <ProfileCard key={m.name} name={m.name} role={m.role} photo={m.photo} />),
            )}
          </div>
          <p className="note">Student coordinators and event teams will be listed once confirmed.</p>
        </div>

        <div id="sponsors" className={styles.column}>
          <SectionHeader eyebrow="Sponsors & partners" title="Partner with Zeitgeist" />
          {SPONSORS.length === 0 && (
            <article className="card glass">
              <p>
                Reach students from engineering colleges across the country, meet skilled participants in coding,
                design and problem solving, and gain visibility across the fest and our channels.
              </p>
              <div className="actions">
                <Button href={`mailto:${SITE.email}?subject=${subject}`}>Become a sponsor</Button>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  )
}

export default PeopleSection
