import SectionHeader from '../components/common/SectionHeader.jsx'
import ProfileCard from '../components/common/ProfileCard/ProfileCard.jsx'
import Button from '../components/common/Button/Button.jsx'
import Sponsor from '../components/common/Sponsor/Sponsor.jsx'
import { TEAM_GROUPS } from '../data/team.js'
import { SITE } from '../data/site.js'
import styles from './blocks.module.css'

function PeopleSection() {
  const subject = encodeURIComponent('Sponsorship enquiry — ZEITGEIST’26')
  return (
    <section className="section" id="team" aria-labelledby="team-title">
      <div className="container" data-reveal>
        <div className={styles.column}>
          <SectionHeader id="team-title" eyebrow="The people behind the fest" title="Meet the organisers" />
          {TEAM_GROUPS.map((group) => (
            <div key={group.id} className={styles.teamGroup}>
              {group.showTitle && <h3 className={`eyebrow ${styles.teamGroupTitle}`}>{group.title}</h3>}
              <div className={styles.teamGrid}>
                {group.members.map((member) => (
                  <ProfileCard key={member.name} name={member.name} role={member.role} photo={member.photo} />
                ))}
              </div>
            </div>
          ))}
        </div>
        <div id="sponsors" className={`card glass ${styles.sponsorStrip}`}>
          <Sponsor variant="card" />
        </div>
        <article className={`card glass ${styles.sponsorBanner}`}>
          <div>
            <h3>Partner with Zeitgeist</h3>
            <p>Connect with students building, coding and creating. Support the next generation of computer science talent.</p>
          </div>
          <Button href={`mailto:${SITE.email}?subject=${subject}`}>Become a sponsor</Button>
        </article>
      </div>
    </section>
  )
}

export default PeopleSection
