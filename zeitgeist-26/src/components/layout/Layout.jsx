import { ViewTransition, useLayoutEffect, useRef, useState } from 'react'
import { Outlet, useLocation, useNavigationType } from 'react-router-dom'
import Navbar from './Navbar/Navbar.jsx'
import Footer from './Footer/Footer.jsx'
import { useDesignScale } from '../../hooks/useDesignScale.js'
import { useReveal } from '../../hooks/useReveal.js'
import '../../styles/transitions.css'

/**
 * Scroll behaviour, as users expect it:
 *  - Back / Forward restores the exact position you left.
 *  - A link with #section scrolls to that section (smoothly).
 *  - Any other navigation starts at the top.
 */
function ScrollManager() {
  const location = useLocation()
  const navType = useNavigationType()
  const positions = useRef({})
  const previousPath = useRef(location.pathname)

  useLayoutEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual'
  }, [])

  // Remember the scroll position of the current history entry. A layout effect
  // detaches the listener synchronously on navigation, before the browser clamps
  // the old position to the (shorter) new page and fires a stray scroll event.
  useLayoutEffect(() => {
    const key = location.key
    const save = () => {
      positions.current[key] = window.scrollY
    }
    window.addEventListener('scroll', save, { passive: true })
    return () => window.removeEventListener('scroll', save)
  }, [location.key])

  useLayoutEffect(() => {
    const changedPage = previousPath.current !== location.pathname
    previousPath.current = location.pathname
    if (changedPage) document.getElementById('main')?.focus({ preventScroll: true })
    const saved = positions.current[location.key]
    if (navType === 'POP' && saved != null) {
      window.scrollTo({ top: saved, behavior: 'instant' })
      return
    }
    if (location.hash) {
      const el = document.getElementById(location.hash.slice(1))
      if (el) {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        el.scrollIntoView({ behavior: changedPage || navType === 'POP' || reduce ? 'instant' : 'smooth', block: 'start' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.key, location.hash, location.pathname, navType])

  return null
}

function Layout() {
  useDesignScale()
  useReveal()
  const { pathname } = useLocation()
  const navigation = useNavigationType()
  const [eventFilters, setEventFilters] = useState({ category: 'all', query: '' })
  return (
    <>
      <ScrollManager />
      {/* one continuous atmosphere behind every section and page */}
      <div className="atmosphere" aria-hidden="true" />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <ViewTransition name="festival-page">
        <main id="main" tabIndex={-1}>
          <div key={pathname} className={navigation === 'POP' ? 'route-page route-pop' : 'route-page'}>
            <Outlet context={{ eventFilters, setEventFilters }} />
          </div>
        </main>
      </ViewTransition>
      <Footer />
    </>
  )
}

export default Layout
