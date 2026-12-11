import { PLANE_PATH, PLANE_VIEWBOX } from './planeLogo.js'
import styles from './Sponsor.module.css'

const PLANE_URL = 'https://plane.so'

/** The Plane logo as vector, in the current text colour. */
export function PlaneLogo({ className = '' }) {
  return (
    <svg className={className} viewBox={PLANE_VIEWBOX} role="img" aria-label="Plane" xmlns="http://www.w3.org/2000/svg">
      <path d={PLANE_PATH} fill="currentColor" fillRule="evenodd" />
    </svg>
  )
}

/**
 * "Sponsored by Plane".
 *  variant="inline" – small, under the hero shield
 *  variant="card"   – the sponsors block on the home page
 */
function Sponsor({ variant = 'inline', className = '' }) {
  return (
    <div className={`${styles.sponsor} ${styles[variant]} ${className}`}>
      <span className={styles.label}>Sponsored by</span>
      <a className={styles.link} href={PLANE_URL} target="_blank" rel="noopener noreferrer">
        <PlaneLogo className={styles.logo} />
      </a>
    </div>
  )
}

export default Sponsor
