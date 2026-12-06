import { useEffect } from 'react'

/** Mounts the 3D wave background into `ref`'s `.scene-canvas` (skipped with reduced motion). */
export function useFestivalScene(ref, enabled = true) {
  useEffect(() => {
    if (!enabled) return undefined
    const element = ref.current
    let cancelled = false
    let dispose
    import('../scene/festivalScene.js').then(({ createFestivalScene }) => {
      if (!cancelled) dispose = createFestivalScene(element)
    }).catch((error) => console.warn('Festival scene unavailable', error))
    return () => {
      cancelled = true
      dispose?.()
    }
  }, [ref, enabled])
}
