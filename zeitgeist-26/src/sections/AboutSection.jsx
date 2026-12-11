import Logo from '../components/common/Logo/Logo.jsx'
import styles from './AboutSection.module.css'

const ORGS = [
  {
    eyebrow: 'The University',
    name: 'JNTUK',
    full: 'Jawaharlal Nehru Technological University Kakinada',
    text: 'Fostering technical education, research and innovation.',
    mark: <img src="/jntuk-logo.png" alt="JNTUK seal" width="250" height="254" />,
  },
  {
    eyebrow: 'The Institution',
    name: 'UCEK',
    full: 'University College of Engineering Kakinada (A)',
    text: 'A legacy of engineering education and academic excellence since 1946.',
    mark: <img src="/jntuk-logo.png" alt="JNTUK seal" width="250" height="254" />,
  },
  {
    eyebrow: 'The Organizer',
    name: 'CSE',
    full: 'Department of Computer Science and Engineering',
    text: 'Inspiring technological innovation, creativity and student excellence.',
    mark: <Logo variant="mark" title="Zeitgeist'26" />,
  },
]

function AboutSection() {
  return (
    <section className={styles.about} id="about" aria-labelledby="about-title">
      <div className="container">
        {/* each data-reveal group slides its children up in turn when it scrolls into view (useReveal) */}
        <div data-reveal>
          <p className={`${styles.eyebrow} ${styles.rise}`}>
            The Fest<span className={styles.grow} aria-hidden="true" />
          </p>
          <div className={styles.intro}>
            <h2 id="about-title" className={styles.rise} style={{ '--i': 1 }}>About<br />Zeitgeist.</h2>
            <span className={`${styles.divider} ${styles.rise}`} style={{ '--i': 2 }} aria-hidden="true" />
            <div className={styles.copy}>
              <p className={styles.rise} style={{ '--i': 2 }}>
                Zeitgeist is a National-Level Technical Carnival organized by the Department of
                Computer Science and Engineering, UCEK, JNTUK.
              </p>
              <p className={styles.rise} style={{ '--i': 3 }}>
                A platform for technology, creativity and innovation, bringing students together to
                learn, compete and collaborate.
              </p>
            </div>
          </div>
          <hr className={`${styles.rule} ${styles.grow}`} style={{ '--i': 3 }} />
        </div>

        <div className={styles.orgs} data-reveal>
          {ORGS.map(({ eyebrow, name, full, text, mark }, i) => (
            <article key={name} className={`${styles.org} ${styles.rise}`} style={{ '--i': i * 1.5 }}>
              <p className={styles.eyebrow}>{eyebrow}</p>
              <div className={styles.brand}>
                <span className={styles.mark}>{mark}</span>
                <div>
                  <h3>{name}</h3>
                  <p className={styles.full}>{full}</p>
                </div>
              </div>
              <p className={styles.text}>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AboutSection
