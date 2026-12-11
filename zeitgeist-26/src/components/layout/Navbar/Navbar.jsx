import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Logo from '../../common/Logo/Logo.jsx'
import RegisterButton from '../../common/RegisterButton.jsx'
import { MORE_LINKS, NAV_LINKS, PAGE_LINKS, SECTION_IDS } from '../../../data/navigation.js'
import { useActiveSection } from '../../../hooks/useActiveSection.js'
import { glideTo } from '../../../hooks/glideTo.js'
import styles from './Navbar.module.css'


function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const moreRef = useRef(null)
  const linksRef = useRef(null)
  const previewRef = useRef(null)
  const toggleRef = useRef(null)
  const { pathname, hash } = useLocation()
  const onHome = pathname === '/'
  const spied = useActiveSection(SECTION_IDS, onHome)
  // on the home page: the section in view; on event pages: "events"
  const activeId = onHome ? spied ?? 'home' : PAGE_LINKS.find((l) => pathname.startsWith(l.to))?.id ?? null
  const moreActive = MORE_LINKS.some((l) => l.id === activeId)

  function moveIndicator(link) {
    const list = linksRef.current
    if (!list) return
    list.style.setProperty('--indicator-opacity', link?.offsetWidth ? '1' : '0')
    if (!link?.offsetWidth) return
    const bounds = link.getBoundingClientRect()
    list.style.setProperty('--indicator-x', `${bounds.left - list.getBoundingClientRect().left}px`)
    list.style.setProperty('--indicator-width', `${bounds.width}px`)
  }

  function refreshIndicator() {
    moveIndicator(previewRef.current ?? linksRef.current?.querySelector(`.${styles.active}`))
  }

  function previewIndicator(event) {
    previewRef.current = event.currentTarget
    refreshIndicator()
  }

  function restoreIndicator() {
    previewRef.current = null
    refreshIndicator()
  }

  useLayoutEffect(() => {
    refreshIndicator()
    const observer = new ResizeObserver(refreshIndicator)
    observer.observe(linksRef.current)
    for (const item of linksRef.current.children) observer.observe(item)
    return () => observer.disconnect()
  }, [activeId])

  // On the home page, start the section glide on the click itself (also when the
  // hash is unchanged); the router's own scroll for the same target is then a no-op.
  const goTo = (id) => {
    setMenuOpen(false)
    setMoreOpen(false)
    if (onHome) glideTo(document.getElementById(id))
  }

  // Close menus on navigation
  const [lastLocation, setLastLocation] = useState(pathname + hash)
  if (lastLocation !== pathname + hash) {
    setLastLocation(pathname + hash)
    setMenuOpen(false)
    setMoreOpen(false)
  }

  // Over the hero the navbar is pure glass; once content scrolls beneath it,
  // it turns more solid so text underneath never competes with the links.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock page scroll behind the open mobile menu
  useEffect(() => {
    if (!menuOpen) return undefined
    const root = document.documentElement
    const previous = root.style.overflow
    const desktop = window.matchMedia('(min-width: 1100px)')
    const onResize = () => { if (desktop.matches) setMenuOpen(false) }
    root.style.overflow = 'hidden'
    desktop.addEventListener('change', onResize)
    return () => {
      root.style.overflow = previous
      desktop.removeEventListener('change', onResize)
    }
  }, [menuOpen])

  // Close the dropdown when keyboard focus moves outside it
  const onMoreBlur = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) setMoreOpen(false)
  }

  // Escape closes; clicking outside closes the More dropdown
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        const toggle = toggleRef.current
        const more = moreRef.current?.querySelector('button')
        if (toggle?.getAttribute('aria-expanded') === 'true') toggle.focus()
        if (more?.getAttribute('aria-expanded') === 'true') more.focus()
        setMenuOpen(false)
        setMoreOpen(false)
      }
    }
    const onClick = (e) => {
      if (moreRef.current && !moreRef.current.contains(e.target)) setMoreOpen(false)
    }
    window.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onClick)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onClick)
    }
  }, [])

  return (
    <header className={styles.header}>
      <nav className={`${styles.nav} glass ${scrolled ? styles.scrolled : ''}`} aria-label="Main">
        <div className={`${styles.navGroup} glass`}>
        <Link
          to="/#home"
          replace={onHome}
          className={styles.brand}
          aria-label="ZEITGEIST’26 home"
          onClick={() => goTo('home')}
        >
          <Logo variant="mark" className={styles.brandMark} title="" />
          <span className={styles.brandName}>ZEITGEIST’26</span>
        </Link>

        <div className={styles.mobileActions}>
          <RegisterButton className={styles.mobileCta}>Register</RegisterButton>
          <button
            ref={toggleRef}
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
        </div>

        <div id="main-menu" className={`${styles.menu} ${menuOpen ? styles.menuOpen : ''}`}>
          <ul ref={linksRef} className={styles.links} onPointerLeave={restoreIndicator}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) restoreIndicator()
            }}>
            {NAV_LINKS.map(({ label, id, to }) => (
              <li key={id} className={styles.item}>
                <Link
                  to={to}
                  replace={onHome}
                  className={`${styles.link} ${activeId === id ? styles.active : ''}`}
                  aria-current={activeId === id ? 'location' : undefined}
                  onPointerEnter={previewIndicator}
                  onFocus={previewIndicator}
                  onClick={() => goTo(id)}
                >
                  {label}
                </Link>
              </li>
            ))}

            {/* desktop: dropdown · mobile: listed inline */}
            <li className={`${styles.item} ${styles.moreItem}`} ref={moreRef} onBlur={onMoreBlur}>
              <button
                type="button"
                className={`${styles.link} ${styles.moreButton} ${moreActive ? styles.active : ''}`}
                aria-expanded={moreOpen}
                aria-controls="more-menu"
                onPointerEnter={previewIndicator}
                onFocus={previewIndicator}
                onClick={() => setMoreOpen((open) => !open)}
              >
                More
                <svg className={styles.caret} viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M3 4.5 6 7.5 9 4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </button>
              <ul id="more-menu" className={`${styles.more} ${moreOpen ? styles.moreOpen : ''}`}>
                {MORE_LINKS.map(({ label, id, to }) => (
                  <li key={id}>
                    <Link
                      to={to}
                      replace={onHome}
                      className={`${styles.moreLink} ${activeId === id ? styles.moreLinkActive : ''}`}
                      aria-current={activeId === id ? 'location' : undefined}
                      onClick={() => goTo(id)}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          </ul>
        </div>
        </div>
        <RegisterButton className={styles.cta} />
      </nav>
    </header>
  )
}

export default Navbar
