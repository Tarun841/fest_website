import { SOCIAL_LINKS } from '../../../data/socials.js'
import styles from './SocialLinks.module.css'

const ICONS = {
  instagram: (
    <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Zm5.25-3.25a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z" />
  ),
  youtube: (
    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />
  ),
  linkedin: (
    <path d="M2.6 8.4h4.2V22H2.6V8.4ZM4.7 1.8a2.4 2.4 0 1 1 0 4.9 2.4 2.4 0 0 1 0-4.9ZM9.4 8.4h4v1.9h.1c.6-1.1 1.9-2.2 4-2.2 4.2 0 5 2.8 5 6.4V22h-4.2v-6.6c0-1.6 0-3.6-2.2-3.6s-2.5 1.7-2.5 3.5V22H9.4V8.4Z" />
  ),
  x: (
    <path d="M18.2 2h3.4l-7.4 8.5L23 22h-6.8l-5.3-7-6.1 7H1.4l7.9-9L1 2h7l4.8 6.4L18.2 2Zm-1.2 18h1.9L7.1 3.9H5.1L17 20Z" />
  ),
}

function SocialLinks({ className = '' }) {
  // Hidden until official profile URLs are added (no placeholder links)
  if (SOCIAL_LINKS.length === 0) return null
  return (
    <ul className={`${styles.list} ${className}`}>
      {SOCIAL_LINKS.map(({ id, label, handle, href }) => (
        <li key={id}>
          <a
            href={href}
            className={`${styles.link} glass${handle ? ` ${styles.profile}` : ''}`}
            aria-label={handle ? `${label} ${handle}` : label}
            target="_blank"
            rel="noreferrer"
          >
            <svg viewBox="0 0 24 24" className={styles.icon} fill="currentColor" aria-hidden="true">
              {ICONS[id]}
            </svg>
            {handle && <span>{handle}</span>}
          </a>
        </li>
      ))}
    </ul>
  )
}

export default SocialLinks
