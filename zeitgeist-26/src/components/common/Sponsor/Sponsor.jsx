import planeLogo from '../../../assets/brands/plane-logo-white.svg'
import styles from './Sponsor.module.css'

const PLANE_URL = 'https://plane.so'

/** Official Plane symbol and wordmark, preserved without alterations. */
export function PlaneLogo({ className = '' }) {
  return (
    <img className={className} src={planeLogo} width="1769" height="368" alt="Plane" />
  )
}

/**
 * "Sponsored by Plane".
 *  variant="inline" – under the hero shield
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
