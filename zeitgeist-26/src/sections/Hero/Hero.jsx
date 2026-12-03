import Logo from '../../components/common/Logo/Logo.jsx'
import Button from '../../components/common/Button/Button.jsx'
import SocialLinks from '../../components/common/SocialLinks/SocialLinks.jsx'
import { REGISTER_HREF } from '../../data/navigation.js'
import styles from './Hero.module.css'

function Hero() {
  return (
    <section id="home" className={styles.hero}>
      {/* Ambient background + 3D ribbon (separate layer so it can move) */}
      <div className={styles.backdrop} aria-hidden="true">
        <div className={styles.ribbon} />
      </div>

      <div className={styles.content}>
        <p className={styles.eyebrow}>
          Welcome to
          <span className={styles.eyebrowLine} aria-hidden="true" />
        </p>
        <h1 className={styles.title}>ZEITGEIST’26</h1>
        <p className={styles.tagline}>A National-Level Technical Carnival</p>

        <div className={styles.actions}>
          <Button href={REGISTER_HREF} className={`${styles.button} ${styles.register}`}>
            Register Now <span aria-hidden="true">→</span>
          </Button>
          <Button href="#events" variant="outline" className={`${styles.button} ${styles.explore}`}>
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
