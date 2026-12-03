import { useLayoutEffect } from 'react'

export const DESIGN_WIDTH = 995

/**
 * Sets the --s CSS variable on <html> to (viewport width without scrollbar) /
 * design width, so desktop layouts written in design pixels scale exactly
 * like the approved mockup.
 */
export function useDesignScale() {
  useLayoutEffect(() => {
    const root = document.documentElement
    const update = () => {
      root.style.setProperty('--s', `${root.clientWidth / DESIGN_WIDTH}px`)
    }
    update()
    const observer = new ResizeObserver(update)
    observer.observe(root)
    return () => observer.disconnect()
  }, [])
}
