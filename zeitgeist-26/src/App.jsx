import { lazy, Suspense, useCallback, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { markLaunched, siteIsOpen } from './launch/siteMode.js'

// Each screen is its own download, so "Coming Soon" visitors never load the 3D site.
const FestRoutes = lazy(() => import('./FestRoutes.jsx'))
const ComingSoonPage = lazy(() => import('./launch/ComingSoonPage.jsx'))
const LaunchPage = lazy(() => import('./launch/LaunchPage.jsx'))

/*
 * /launch is always the launch page. Every other path shows the full site once it
 * is open (VITE_SITE_MODE=live, or launched in this browser), "Coming Soon" until then.
 */
function App() {
  const [open, setOpen] = useState(siteIsOpen)
  const launch = useCallback(() => {
    markLaunched()
    setOpen(true)
  }, [])
  const reset = useCallback(() => setOpen(siteIsOpen()), [])

  return (
    <BrowserRouter>
      <Suspense fallback={<div className="app-loading" aria-hidden="true" />}>
        <Routes>
          <Route path="/launch" element={<LaunchPage onLaunch={launch} onReset={reset} />} />
          <Route path="*" element={open ? <FestRoutes /> : <ComingSoonPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default App
