import styles from './ProfileCard.module.css'

/** Consistent profile card. Shows a round portrait when there is one, otherwise just the name and role. */
function ProfileCard({ name, role, photo }) {
  return (
    <article className={`${styles.card} hover-card glass`}>
      {photo && <img className={styles.avatar} src={photo} alt={`Portrait of ${name}`} loading="lazy" />}
      <div>
        <h3 className={styles.name}>{name}</h3>
        <p className={styles.role}>{role}</p>
      </div>
    </article>
  )
}

export default ProfileCard
