import { Link } from 'react-router-dom'
import Logo from '../../components/common/Logo/Logo.jsx'
import Button from '../../components/common/Button/Button.jsx'
import Countdown from '../../components/common/Countdown.jsx'
import RegisterButton from '../../components/common/RegisterButton.jsx'
import { SITE } from '../../data/site.js'
import { glideTo } from '../../hooks/glideTo.js'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <header className={styles.presents}>
        <img
          className={styles.seal}
          src="/jntuk-logo.png"
          alt="JNTUK seal"
          width="281"
          height="316"
        />
        <div>
          <p className={styles.university}>Jawaharlal Nehru Technological University Kakinada</p>
          <p className={styles.dept}>Department of CSE Presents</p>
        </div>
      </header>
      <div className={styles.content}>
        <h1>ZEITGEIST<span>’26</span></h1>
        <p className={styles.tagline}>{SITE.tagline}</p>
        <p className={styles.dates}>{SITE.dates}</p>
        <div className={styles.actions}>
          <RegisterButton>Registration</RegisterButton>
          <Button to="/events" variant="outline">Explore Events</Button>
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
      <Link className={styles.scroll} to="/#about" onClick={() => glideTo(document.getElementById('about'))}><span aria-hidden="true" /> Discover the fest</Link>
      <div className={styles.timer}><Countdown /></div>
    </section>
  )
}
