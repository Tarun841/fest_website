import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Subtle entrance animation: elements with `data-reveal` fade up the first
 * time they scroll into view. Content is fully visible without JS, with
 * reduced motion, or if IntersectionObserver is unavailable.
 */
export function useReveal() {
  const { pathname } = useLocation()

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const root = document.documentElement
    if (reduce || !('IntersectionObserver' in window)) return undefined

    root.classList.add('reveal-ready')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
            observer.unobserve(entry.target)
          }
        })
      },
      // threshold 0: tall sections (e.g. the events grid on phones) reveal as
      // soon as they enter, instead of after a large part is on screen
      // positive bottom margin: start just before it scrolls in, so a user
      // scrolling quickly never sees a blank area
      { rootMargin: '0px 0px 12% 0px', threshold: 0 },
    )
    // wait a frame so the new page's DOM is in place
    const raf = requestAnimationFrame(() => {
      document.querySelectorAll('[data-reveal]:not(.is-revealed)').forEach((el) => observer.observe(el))
    })
    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
    }
  }, [pathname])
}
