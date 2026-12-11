import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout.jsx'
import HomePage from './pages/HomePage.jsx'
import EventDetailPage from './pages/EventDetailPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import SectionPage from './pages/SectionPage.jsx'
import EventsSection from './sections/EventsSection.jsx'
import HackathonSection from './sections/HackathonSection.jsx'
import CultivoSection from './sections/CultivoSection.jsx'

// Home is one continuous page; Events, Hackathon and Cultivo have their own pages.
// The other sitemap paths from the design brief stay valid and lead to their home-page section.
const SECTION_ROUTES = {
  about: 'about',
  schedule: 'schedule',
  gallery: 'gallery',
  team: 'team',
  sponsors: 'sponsors',
  contact: 'contact',
}

/** The full festival site. Loaded only once the site is open (see launch/siteMode.js). */
function FestRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="events" element={<SectionPage title="Events" description="Technical events and contests at ZEITGEIST’26." profile={1}><EventsSection /></SectionPage>} />
        <Route path="events/:slug" element={<EventDetailPage />} />
        <Route path="hackathon" element={<SectionPage title="Hackathon" description="The ZEITGEIST’26 hackathon." profile={4}><HackathonSection /></SectionPage>} />
        <Route path="cultivo" element={<SectionPage title="Cultivo" description="Cultivo at ZEITGEIST’26." profile={2}><CultivoSection /></SectionPage>} />
        {Object.entries(SECTION_ROUTES).map(([path, id]) => (
          <Route key={path} path={path} element={<Navigate to={`/#${id}`} replace />} />
        ))}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default FestRoutes
