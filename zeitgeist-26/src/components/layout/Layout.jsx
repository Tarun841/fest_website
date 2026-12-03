import { useEffect, useLayoutEffect, useRef } from 'react'
import { Outlet, useLocation, useNavigationType } from 'react-router-dom'
import Navbar from './Navbar/Navbar.jsx'
import Footer from './Footer/Footer.jsx'
import { useDesignScale } from '../../hooks/useDesignScale.js'
import { useReveal } from '../../hooks/useReveal.js'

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

  useEffect(() => {
    const saved = positions.current[location.key]
    if (navType === 'POP' && saved != null) {
      window.scrollTo({ top: saved, behavior: 'instant' })
      return
    }
    if (location.hash) {
      const el = document.getElementById(decodeURIComponent(location.hash.slice(1)))
      if (el) {
        el.scrollIntoView({ behavior: navType === 'POP' ? 'instant' : 'smooth', block: 'start' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.key, location.hash, navType])

  return null
}

function Layout() {
  useDesignScale()
  useReveal()
  return (
    <>
      <ScrollManager />
      {/* one continuous atmosphere behind every section and page */}
      <div className="atmosphere" aria-hidden="true" />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default Layout
