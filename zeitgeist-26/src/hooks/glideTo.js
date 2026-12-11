let active // { element, stop } while a glide is running

/**
 * Scrolls to `element` with a slow, eased glide (~1s) instead of the browser's
 * quick smooth scroll, so moving between sections reads as a page transition.
 * Call it straight from a click so it starts at once; a repeat call for the same
 * target (e.g. from the router once it commits) is ignored. Any wheel, touch or
 * key input hands control straight back to the user.
 */
export function glideTo(element) {
  if (!element || active?.element === element) return
  active?.stop()
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    element.scrollIntoView({ behavior: 'instant', block: 'start' })
    return
  }

  const margin = parseFloat(getComputedStyle(element).scrollMarginTop) || 0
  const from = window.scrollY
  // layout position, not getBoundingClientRect: sections may be mid-transform (About rises from below)
  let top = 0
  for (let el = element; el; el = el.offsetParent) top += el.offsetTop
  const to = Math.min(top - margin, document.documentElement.scrollHeight - window.innerHeight)
  const distance = to - from
  if (Math.abs(distance) < 2) return

  const duration = Math.min(1400, 650 + Math.abs(distance) * 0.35)
  const start = performance.now()
  let frame
  // easeInOutQuad: moves from the first frame, soft landing
  const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2)
  const step = (now) => {
    const t = Math.min((now - start) / duration, 1)
    window.scrollTo({ top: from + distance * ease(t), behavior: 'instant' })
    if (t < 1) frame = requestAnimationFrame(step)
    else stop()
  }
  const stop = () => {
    cancelAnimationFrame(frame)
    for (const type of ['wheel', 'touchstart', 'keydown']) window.removeEventListener(type, stop)
    active = undefined
  }
  for (const type of ['wheel', 'touchstart', 'keydown']) window.addEventListener(type, stop, { passive: true })
  active = { element, stop }
  frame = requestAnimationFrame(step)
}
