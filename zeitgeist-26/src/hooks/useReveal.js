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
    if (!('IntersectionObserver' in window)) return undefined

    const targets = document.querySelectorAll('[data-reveal]:not(.is-revealed)')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -24px 0px', threshold: 0 },
    )
    targets.forEach((element) => {
      element.classList.add('reveal-ready')
      observer.observe(element)
    })
    return () => {
      observer.disconnect()
      targets.forEach((element) => element.classList.remove('reveal-ready'))
    }
  }, [pathname])
}
