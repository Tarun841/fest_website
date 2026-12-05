import { Link } from 'react-router-dom'
import Logo from '../../common/Logo/Logo.jsx'
import SocialLinks from '../../common/SocialLinks/SocialLinks.jsx'
import RegisterButton from '../../common/RegisterButton.jsx'
import { MORE_LINKS, NAV_LINKS } from '../../../data/navigation.js'
import { SITE } from '../../../data/site.js'
import styles from './Footer.module.css'

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brandCol}>
          <Link to="/#home" className={styles.brand} aria-label="ZEITGEIST’26 home">
            <Logo variant="mark" className={styles.mark} title="" />
            <span className={styles.brandName}>ZEITGEIST’26</span>
          </Link>
          <p className={styles.about}>
            {SITE.tagline}, organised by the {SITE.organiser}, UCEK, JNTUK Kakinada, on {SITE.dates}.
          </p>
          <RegisterButton className={styles.cta} />
        </div>

        <nav aria-label="Footer">
          <h2 className={styles.colTitle}>Explore</h2>
          <ul className={styles.links}>
            {NAV_LINKS.map(({ label, to }) => (
              <li key={label}>
                <Link to={to}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="More">
          <h2 className={styles.colTitle}>More</h2>
          <ul className={styles.links}>
            {MORE_LINKS.map(({ label, to }) => (
              <li key={label}>
                <Link to={to}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={styles.colTitle}>Contact</h2>
          <a className={styles.email} href={`mailto:${SITE.email}`}>
            {SITE.email}
          </a>
          <address className={styles.address}>
            {SITE.address.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </address>
          <SocialLinks className={styles.socials} />
        </div>
      </div>

      <div className={`container ${styles.bottom}`}>
        <p>© 2026 ZEITGEIST · {SITE.shortOrg}</p>
        <Link to="/#faqs">FAQs</Link>
      </div>
    </footer>
  )
}

export default Footer
