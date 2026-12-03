import SectionHeader from '../components/common/SectionHeader.jsx'
import FaqList from '../components/common/FaqList/FaqList.jsx'
import Notice from '../components/common/Notice.jsx'
import Button from '../components/common/Button/Button.jsx'
import { FAQS } from '../data/faqs.js'
import { SITE } from '../data/site.js'
import styles from './blocks.module.css'

const ICONS = {
  mail: 'M4 6h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Zm0 1 8 6 8-6',
  pin: 'M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12Zm0-9.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
}

function ContactRow({ icon, label, children }) {
  return (
    <div className={styles.contactRow}>
      <span className={styles.iconBadge} aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d={ICONS[icon]} />
        </svg>
      </span>
      <div>
        <p className={styles.contactLabel}>{label}</p>
        {children}
      </div>
    </div>
  )
}

function ContactSection() {
  return (
    <section className="section" id="contact" aria-labelledby="contact-title">
      <span className="ribbon-echo ribbon-echo--left" aria-hidden="true" />
      <div className={`container ${styles.split}`} data-reveal>
        <div className={styles.column}>
          <SectionHeader
            id="contact-title"
            eyebrow="Contact"
            title="Get in touch"
            lead="Questions about registration, events or the venue? We are here to help."
          />
          <Notice title="Registration status" id="registration">
            Registration is not open yet. The official link will appear on every Register button as soon as it is
            live.
          </Notice>
          <article className={`card glass ${styles.stack}`}>
            <ContactRow icon="mail" label="Email">
              <a className={styles.link} href={`mailto:${SITE.email}`}>
                {/* on narrow screens, wrap cleanly after the @ */}
                {SITE.email.split('@')[0]}
                <wbr />@{SITE.email.split('@')[1]}
              </a>
            </ContactRow>
            <ContactRow icon="pin" label="Venue">
              <address className={styles.address}>
                {SITE.address.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </address>
            </ContactRow>
            <div className={styles.cardActions}>
              <Button href={SITE.mapUrl} variant="outline">
                Open in Google Maps
              </Button>
            </div>
          </article>
        </div>

        <div id="faqs" className={styles.column}>
          <SectionHeader eyebrow="FAQs" title="Frequently asked questions" />
          <FaqList items={FAQS} />
        </div>
      </div>
    </section>
  )
}

export default ContactSection
