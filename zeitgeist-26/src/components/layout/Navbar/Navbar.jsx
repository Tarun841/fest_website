import { useEffect, useState } from 'react'
import Logo from '../../common/Logo/Logo.jsx'
import Button from '../../common/Button/Button.jsx'
import { NAV_LINKS, REGISTER_HREF } from '../../../data/navigation.js'
import styles from './Navbar.module.css'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeId, setActiveId] = useState(() => {
    const hash = window.location.hash.slice(1)
    return NAV_LINKS.some((link) => link.id === hash) ? hash : 'home'
  })

  useEffect(() => {
    const sections = NAV_LINKS.map(({ id }) => document.getElementById(id)).filter(Boolean)
    const update = () => {
      const marker = window.innerHeight * 0.42
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4
      let current = sections[0]
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= marker) current = section
      }
      setActiveId((atBottom ? sections.at(-1) : current)?.id ?? 'home')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  // Close the mobile menu with Escape
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const selectLink = (id) => {
    setActiveId(id)
    setMenuOpen(false)
  }

  return (
    <header className={styles.header}>
      <nav className={`${styles.nav} glass`} aria-label="Main">
        <a href="#home" className={styles.brand} onClick={() => selectLink('home')}>
          <Logo variant="mark" className={styles.brandMark} title="" />
          <span className={styles.brandName}>ZEITGEIST’26</span>
        </a>

        <button
          type="button"
          className={`${styles.toggle} ${menuOpen ? styles.toggleOpen : ''}`}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="main-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <div id="main-menu" className={`${styles.menu} ${menuOpen ? styles.menuOpen : ''}`}>
          <ul className={styles.links}>
            {NAV_LINKS.map(({ id, label, href }) => (
              <li key={id} className={styles.item}>
                <a
                  href={href}
                  className={`${styles.link} ${activeId === id ? styles.active : ''}`}
                  aria-current={activeId === id ? 'location' : undefined}
                  onClick={() => selectLink(id)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <Button href={REGISTER_HREF} className={styles.cta} onClick={() => setMenuOpen(false)}>
            Registration
          </Button>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
