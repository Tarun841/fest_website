/*
 * Launch gate. VITE_SITE_MODE (see .env) decides what visitors see:
 *   production – "Coming Soon" everywhere except /launch
 *   live       – the full site
 * Pressing "Launch Website" on /launch remembers the launch in this browser
 * (localStorage), so that screen keeps showing the full site afterwards.
 * Open /launch?reset to forget it again, e.g. after a rehearsal.
 *
 * In production the server (server.mjs) reads VITE_SITE_MODE when it starts and
 * passes it to the page as window.__SITE_MODE__, so changing the Railway variable
 * takes effect on the next restart without a rebuild. Without the server (vite dev,
 * vite preview) the value built from .env is used.
 */
const mode = (typeof window !== 'undefined' && window.__SITE_MODE__) || import.meta.env.VITE_SITE_MODE
export const SITE_MODE = mode === 'production' ? 'production' : 'live'

const STORAGE_KEY = 'zeitgeist26:launched'

export function hasLaunched() {
  try {
    return localStorage.getItem(STORAGE_KEY) === '1'
  } catch {
    return false
  }
}

export function markLaunched() {
  try {
    localStorage.setItem(STORAGE_KEY, '1')
  } catch {
    // storage blocked (private mode): the launch still holds until the tab reloads
  }
}

export function forgetLaunch() {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    // nothing stored
  }
}

/** True when the full site should be shown. */
export const siteIsOpen = () => SITE_MODE === 'live' || hasLaunched()
