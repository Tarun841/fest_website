import { Link } from 'react-router-dom'
import Logo from '../../components/common/Logo/Logo.jsx'
import Button from '../../components/common/Button/Button.jsx'
import Countdown from '../../components/common/Countdown.jsx'
import RegisterButton from '../../components/common/RegisterButton.jsx'
import Sponsor from '../../components/common/Sponsor/Sponsor.jsx'
import { SITE } from '../../data/site.js'
import { glideTo } from '../../hooks/glideTo.js'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.content}>
        <p className={styles.organiser}>Department of CSE · UCEK · JNTUK</p>
        <h1>ZEITGEIST<span>’26</span></h1>
        <p className={styles.tagline}>{SITE.tagline}</p>
        <p className={styles.pitch}>Code. Create. Connect.</p>
        <p className={styles.dates}>{SITE.dates}</p>
        <div className={styles.actions}>
          <RegisterButton>Registration</RegisterButton>
          <Button to="/events" variant="outline">Explore Events</Button>
        </div>
        <div className={styles.timer}><Countdown /></div>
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
          aria-description="Drag sideways or use the arrow keys to turn the shield. When released it spins back to where it started."
        />
        <Sponsor className={styles.sponsor} />
      </div>
      <Link className={styles.scroll} to="/#about" onClick={() => glideTo(document.getElementById('about'))}><span aria-hidden="true" /> Discover the fest</Link>
    </section>
  )
}
