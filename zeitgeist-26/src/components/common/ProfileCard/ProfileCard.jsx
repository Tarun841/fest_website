import styles from './ProfileCard.module.css'

// "Dr. N. Ramakrishnaiah" -> "NR", "Dr. A. Krishna Mohan" -> "AM"
const initials = (name) => {
  const parts = name
    .replace(/^(Dr|Prof|Mr|Ms|Mrs)\.?\s+/i, '')
    .split(/\s+/)
    .filter(Boolean)
  const first = parts[0]?.[0] ?? ''
  const last = parts.length > 1 ? parts[parts.length - 1][0] : ''
  return (first + last).toUpperCase()
}

/** Consistent profile card. Uses initials until an approved portrait exists. */
function ProfileCard({ name, role, photo }) {
  return (
    <article className={`${styles.card} hover-card glass`}>
      {photo ? (
        <img className={styles.avatar} src={photo} alt={`Portrait of ${name}`} loading="lazy" />
      ) : (
        <span className={styles.avatar} aria-hidden="true">
          {initials(name)}
        </span>
      )}
      <div>
        <h3 className={styles.name}>{name}</h3>
        <p className={styles.role}>{role}</p>
      </div>
    </article>
  )
}

export default ProfileCard
