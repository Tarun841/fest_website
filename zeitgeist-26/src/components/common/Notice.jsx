import styles from '../../sections/blocks.module.css'

/** Status notice for "to be announced" / "coming soon" states. */
function Notice({ title, children, id }) {
  return (
    <div className={`${styles.notice} glass`} id={id} role="note">
      <span className={styles.noticeIcon} aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM12 8v4M12 16h.01" />
        </svg>
      </span>
      <div>
        <h3>{title}</h3>
        <p>{children}</p>
      </div>
    </div>
  )
}

export default Notice
