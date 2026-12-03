import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout.jsx'
import HomePage from './pages/HomePage.jsx'
import EventDetailPage from './pages/EventDetailPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

// One continuous page; event details open on their own route.
// Sitemap paths from the design brief stay valid and lead to their section.
const SECTION_ROUTES = {
  about: 'about',
  events: 'events',
  hackathon: 'hackathon',
  schedule: 'schedule',
  gallery: 'gallery',
  cultivo: 'cultivo',
  team: 'team',
  sponsors: 'sponsors',
  contact: 'contact',
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="events/:slug" element={<EventDetailPage />} />
          {Object.entries(SECTION_ROUTES).map(([path, id]) => (
            <Route key={path} path={path} element={<Navigate to={`/#${id}`} replace />} />
          ))}
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
