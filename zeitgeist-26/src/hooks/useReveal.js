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
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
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
