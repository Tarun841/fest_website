import styles from './CtaBanner.module.css'

/** Closing call-to-action panel used at the end of pages. */
function CtaBanner({ title, text, children, id }) {
  return (
    <div className={`${styles.banner} glass`} id={id}>
      <div className={styles.glow} aria-hidden="true" />
      <h2 className={`heading heading--sm ${styles.title}`}>{title}</h2>
      {text && <p className={styles.text}>{text}</p>}
      {children && <div className="actions">{children}</div>}
    </div>
  )
}

export default CtaBanner
