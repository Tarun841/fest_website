import styles from './PageHeader.module.css'

/** Hero band at the top of every inner page. */
function PageHeader({ eyebrow, title, lead, children }) {
  return (
    <section className={styles.header}>
      <div className={styles.glow} aria-hidden="true" />
      <div className={`container ${styles.inner}`}>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className={styles.title}>{title}</h1>
        {lead && <p className={`lead ${styles.lead}`}>{lead}</p>}
        {children && <div className="actions">{children}</div>}
      </div>
    </section>
  )
}

export default PageHeader
