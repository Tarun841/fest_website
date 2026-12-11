import '@fontsource-variable/unbounded'
import '@fontsource-variable/manrope'
import Logo from '../components/common/Logo/Logo.jsx'
import SceneStage from './SceneStage.jsx'
import styles from './ComingSoonPage.module.css'

/** "Coming Soon" holding page, shown on every route until the site is launched. */
function ComingSoonPage() {
  return (
    <SceneStage>
      <section className={styles.hero}>
        <Logo className={styles.logo} glow={false} title="ZEITGEIST logo" />
        <h1 className={styles.title}>
          <span className={styles.titleIn}>
            ZEITGEIST<span className={styles.yr}>’26</span>
          </span>
        </h1>
        <p className={styles.soon}>
          <span>Coming Soon</span>
        </p>
        <p className={styles.tagline}>A National-Level Technical Carnival</p>
        <p className={styles.dept}>
          Department of CSE<i aria-hidden="true" />UCEK<i aria-hidden="true" />JNTUK
        </p>
      </section>
    </SceneStage>
  )
}

export default ComingSoonPage
