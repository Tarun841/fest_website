import styles from './AboutSection.module.css'

const UniversityIcon = () => (
  <svg viewBox="0 0 64 64" fill="currentColor" aria-hidden="true">
    <path d="M32 4 4 18v5h56v-5L32 4Zm0 8.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7Z" />
    <path d="M8 26h48v4H8zM11 33h7v19h-7zM22.5 33h7v19h-7zM34.5 33h7v19h-7zM46 33h7v19h-7zM6 55h52v5H6z" />
  </svg>
)

const CodeIcon = () => (
  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="5" y="7" width="54" height="38" rx="6" />
    <path d="M26 54h12M32 45v9M24 20l-6 6 6 6M40 20l6 6-6 6M35 17l-6 18" />
  </svg>
)

const ORGS = [
  {
    eyebrow: '01 / The University',
    name: 'JNTUK',
    full: 'Jawaharlal Nehru Technological University Kakinada',
    text: 'Fostering technical education, research and innovation.',
    mark: <img src="/jntuk-logo.png" alt="JNTUK seal" width="281" height="316" />,
  },
  {
    eyebrow: '02 / The Institution',
    name: 'UCEK',
    full: 'University College of Engineering Kakinada (A)',
    text: 'A legacy of engineering education and academic excellence since 1946.',
    mark: <UniversityIcon />,
  },
  {
    eyebrow: '03 / The Organizer',
    name: 'CSE',
    full: 'Department of Computer Science and Engineering',
    text: 'Inspiring technological innovation, creativity and student excellence.',
    mark: <CodeIcon />,
  },
]

function AboutSection() {
  return (
    <section className={styles.about} id="about" aria-labelledby="about-title">
      <div className="container">
        {/* each data-reveal group slides its children up in turn when it scrolls into view (useReveal) */}
        <div data-reveal>
          <p className={`${styles.eyebrow} ${styles.rise}`}>
            01 / The Fest<span className={styles.grow} aria-hidden="true" />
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
