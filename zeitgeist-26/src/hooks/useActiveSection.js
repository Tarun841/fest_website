import { useEffect, useState } from 'react'

/**
 * Highlight the last section reached below the navbar, including compact anchors.
 */
export function useActiveSection(ids, enabled = true) {
  const [active, setActive] = useState(null)

  useEffect(() => {
    if (!enabled) return undefined
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean)
    if (elements.length === 0) return undefined

    let frame
    const update = () => {
      frame = undefined
      const reached = elements.filter((element) => element.getBoundingClientRect().top <= 160)
      setActive((reached.at(-1) ?? elements[0]).id)
    }
    const schedule = () => { frame ??= requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [ids, enabled])

  return enabled ? active : null
}
