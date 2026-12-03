import { TBA } from '../../../data/site.js'
import styles from './QuickFacts.module.css'

/** Facts grid. Unconfirmed values (null) render as "To be announced". */
function QuickFacts({ items }) {
  return (
    <dl className={styles.grid}>
      {items.map(({ label, value }) => (
        <div key={label} className={`${styles.fact} glass`}>
          <dt>{label}</dt>
          <dd className={value ? undefined : 'tba'}>{value ?? TBA}</dd>
        </div>
      ))}
    </dl>
  )
}

export default QuickFacts
