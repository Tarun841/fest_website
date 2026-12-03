import SectionHeader from '../components/common/SectionHeader.jsx'
import Button from '../components/common/Button/Button.jsx'
import styles from './blocks.module.css'

// Institution copy is general and should be replaced with the committee's
// approved text. No stock photos are used to depict the institutions.
const INSTITUTIONS = [
  {
    title: 'JNTUK',
    text: 'Jawaharlal Nehru Technological University Kakinada is a public state university in Kakinada, Andhra Pradesh, offering programmes in engineering, technology, pharmacy and management.',
  },
  {
    title: 'UCEK',
    text: 'University College of Engineering Kakinada is the constituent engineering college of JNTUK and one of the oldest engineering institutions in Andhra Pradesh.',
  },
  {
    title: 'Department of CSE',
    text: 'The Department of Computer Science and Engineering connects classroom learning with real-world practice. Zeitgeist is its flagship national-level technical carnival.',
  },
]

const OBJECTIVES = ['Learning', 'Creativity', 'Innovation', 'Collaboration']

function AboutSection() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <span className="ribbon-echo ribbon-echo--right" aria-hidden="true" />
      <div className={`container ${styles.split}`} data-reveal>
        <div>
          <SectionHeader
            id="about-title"
            eyebrow="About Zeitgeist"
            title="A decade of technical excellence"
            lead="Zeitgeist is a national-level technical carnival organised by the Department of CSE, UCEK, JNTUK. For a decade it has fostered innovation and technical excellence — bringing together emerging technologies, engaging workshops, competitions and recreational activities to inspire learning, creativity and collaboration."
          />
          <ul className={styles.tags} aria-label="Objectives">
            {OBJECTIVES.map((o) => (
              <li key={o} className="glass">
                {o}
              </li>
            ))}
          </ul>
          <div className="actions">
            <Button to="/#events" variant="outline">
              Explore the events
            </Button>
          </div>
        </div>
        <div className={styles.stack}>
          {INSTITUTIONS.map((item) => (
            <article key={item.title} className="card glass">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AboutSection
