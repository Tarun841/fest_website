import Logo from '../../components/common/Logo/Logo.jsx'
import Button from '../../components/common/Button/Button.jsx'
import RegisterButton from '../../components/common/RegisterButton.jsx'
import { SITE } from '../../data/site.js'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.content}>
        <p className="chapter-label">Department of CSE · UCEK · JNTUK</p>
        <h1>ZEITGEIST<span>’26</span></h1>
        <p className={styles.tagline}>{SITE.tagline}</p>
        <p className={styles.dates}>{SITE.dates}</p>
        <div className={styles.actions}>
          <RegisterButton>Registration</RegisterButton>
          <Button to="/#events" variant="outline">Explore Events</Button>
        </div>
      </div>
      <div className={styles.emblem}>
        <div className={styles.logoWrap} data-shield-slot aria-hidden="true">
          <Logo variant="mark" title="" />
        </div>
        <button
          className={styles.shieldHandle}
          type="button"
          data-shield-handle
          aria-label="Spin the Zeitgeist shield"
          aria-description="Drag sideways to turn the shield, or use the left and right arrow keys."
        />
      </div>
      <a className={styles.scroll} href="#about"><span aria-hidden="true" /> Discover the fest</a>
    </section>
  )
}
