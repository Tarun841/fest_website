import { useState } from 'react'
import SectionHeader from '../components/common/SectionHeader.jsx'
import Button from '../components/common/Button/Button.jsx'
import styles from './blocks.module.css'

const INSTITUTIONS = [
  {
    id: 'ucek',
    label: 'UCEK',
    title: 'University College of Engineering Kakinada',
    paragraphs: [
      'University College of Engineering Kakinada, a premier institution under JNTU Kakinada, was originally established in 1946 as the College of Engineering, Vizagpatnam. Spread across a lush 110-acre campus in the port city of Kakinada, the college has a rich legacy of academic excellence and cultural heritage.',
    ],
  },
  {
    id: 'jntuk',
    label: 'JNTUK',
    title: 'Jawaharlal Nehru Technological University, Kakinada (JNTUK)',
    paragraphs: [
      'Jawaharlal Nehru Technological University Kakinada (JNTUK) was established in 2008 under Act No. 30 of 2008 by the Government of Andhra Pradesh. It emerged as an autonomous entity from the erstwhile JNTU Hyderabad following the trifurcation of the university. Its roots trace back to the College of Engineering, Vizagapatnam, founded in 1946, making it one of the oldest engineering institutions in South India.',
      'Headquartered in the port city of Kakinada, the university is spread over 100 acres and houses academic blocks, laboratories, libraries, hostels and sports facilities.',
    ],
  },
  {
    id: 'cse',
    label: 'Department of CSE',
    title: 'Department of Computer Science and Engineering',
    paragraphs: [
      'The Department of Computer Science and Engineering connects classroom learning with real-world practice. Zeitgeist is the college fest organised by the department.',
    ],
  },
]

const OBJECTIVES = ['Learning', 'Creativity', 'Innovation', 'Collaboration']

function AboutSection() {
  const [activeTab, setActiveTab] = useState(0)

  function handleTabKey(event, index) {
    const last = INSTITUTIONS.length - 1
    const next = {
      ArrowLeft: index === 0 ? last : index - 1,
      ArrowRight: index === last ? 0 : index + 1,
      Home: 0,
      End: last,
    }[event.key]
    if (next === undefined) return

    event.preventDefault()
    setActiveTab(next)
    event.currentTarget.parentElement.children[next].focus()
  }

  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <span className="ribbon-echo ribbon-echo--right" aria-hidden="true" />
      <div className={`container ${styles.split}`}>
        <div data-reveal>
          <SectionHeader
            id="about-title"
            eyebrow="About Zeitgeist"
            title="The college fest by the Department of CSE"
            lead="Zeitgeist is a national-level technical fest organised by the Department of Computer Science and Engineering at University College of Engineering Kakinada, JNTUK. It brings students together for workshops, technical events, competitions and recreational activities."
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
        <div className={styles.stack} data-reveal>
          <div className={styles.institutionTabs} role="tablist" aria-label="About the organisers">
            {INSTITUTIONS.map(({ id, label }, index) => (
              <button
                key={id}
                id={`about-tab-${id}`}
                type="button"
                role="tab"
                aria-selected={activeTab === index}
                aria-controls={`about-panel-${id}`}
                tabIndex={activeTab === index ? 0 : -1}
                className={`glass ${styles.filter} ${activeTab === index ? styles.filterActive : ''}`}
                onClick={() => setActiveTab(index)}
                onKeyDown={(event) => handleTabKey(event, index)}
              >
                {label}
              </button>
            ))}
          </div>
          {INSTITUTIONS.map(({ id, title, paragraphs }, index) => (
            <article
              key={id}
              id={`about-panel-${id}`}
              role="tabpanel"
              aria-labelledby={`about-tab-${id}`}
              className={`card glass ${styles.institutionPanel} content-enter`}
              tabIndex={0}
              hidden={activeTab !== index}
            >
              <h3>{title}</h3>
              {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AboutSection
