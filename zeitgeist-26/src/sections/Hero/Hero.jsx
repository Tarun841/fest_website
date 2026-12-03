import Logo from '../../components/common/Logo/Logo.jsx'
import Button from '../../components/common/Button/Button.jsx'
import RegisterButton from '../../components/common/RegisterButton.jsx'
import SocialLinks from '../../components/common/SocialLinks/SocialLinks.jsx'
import { SITE, TBA } from '../../data/site.js'
import styles from './Hero.module.css'

function Hero() {
  return (
    <section className={styles.hero} id="home" aria-labelledby="hero-title">
      {/* Ambient background + 3D ribbon (separate layer so it can move) */}
      <div className={styles.backdrop} aria-hidden="true">
        <div className={styles.ribbon} />
      </div>

      <div className={styles.content}>
        <p className={styles.eyebrow}>
          Welcome to
          <span className={styles.eyebrowLine} aria-hidden="true" />
        </p>
        <h1 className={styles.title} id="hero-title">
          ZEITGEIST’26
        </h1>
        <p className={styles.tagline}>{SITE.motto}</p>

        {/* when + where: right after the tagline, before the calls to action */}
        <ul className={styles.meta} aria-label="Fest details">
          <li className={`${styles.chip} glass`}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 3v3M17 3v3M4 9h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" />
            </svg>
            <span className="visually-hidden">Dates: </span>
            {SITE.dates ?? `Dates ${TBA.toLowerCase()}`}
          </li>
          <li className={`${styles.chip} glass`}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12Zm0-9.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
            </svg>
            <span className="visually-hidden">Venue: </span>
            {SITE.venue}
          </li>
        </ul>

        <div className={styles.actions}>
          <RegisterButton className={`${styles.button} ${styles.register}`}>
            Register Now <span aria-hidden="true">→</span>
          </RegisterButton>
          <Button to="/#events" variant="outline" className={`${styles.button} ${styles.explore}`}>
            Explore Events
          </Button>
        </div>

        <SocialLinks className={styles.socials} />
      </div>

      <div className={styles.logoWrap}>
        <Logo variant="full" className={styles.logo} />
      </div>
    </section>
  )
}

export default Hero
