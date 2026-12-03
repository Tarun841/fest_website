import styles from './FaqList.module.css'

/** Accessible FAQ accordion built on native <details>/<summary>. */
function FaqList({ items }) {
  return (
    <div className={styles.list}>
      {items.map(({ q, a }) => (
        <details key={q} className={`${styles.item} glass`}>
          <summary className={styles.q}>
            {q}
            <span className={styles.icon} aria-hidden="true" />
          </summary>
          <p className={styles.a}>{a}</p>
        </details>
      ))}
    </div>
  )
}

export default FaqList
