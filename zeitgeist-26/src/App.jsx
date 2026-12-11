import { lazy, Suspense } from 'react'
import { BrowserRouter } from 'react-router-dom'

const FestRoutes = lazy(() => import('./FestRoutes.jsx'))

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div className="app-loading" aria-hidden="true" />}>
        <FestRoutes />
      </Suspense>
    </BrowserRouter>
  )
}

export default App
