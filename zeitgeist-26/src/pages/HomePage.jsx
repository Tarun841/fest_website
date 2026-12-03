import Hero from '../sections/Hero/Hero.jsx'
import Countdown from '../components/common/Countdown.jsx'
import AboutSection from '../sections/AboutSection.jsx'
import EventsSection from '../sections/EventsSection.jsx'
import HackathonSection from '../sections/HackathonSection.jsx'
import CultivoSection from '../sections/CultivoSection.jsx'
import UpdatesSection from '../sections/UpdatesSection.jsx'
import PeopleSection from '../sections/PeopleSection.jsx'
import ContactSection from '../sections/ContactSection.jsx'
import { usePageMeta } from '../hooks/usePageMeta.js'

/** The whole fest on one continuous page; the navbar scrolls between sections. */
function HomePage() {
  usePageMeta(
    null,
    'ZEITGEIST’26 — A National-Level Technical Carnival by the Department of CSE, UCEK, JNTUK Kakinada. Events, contests, hackathon and Cultivo.',
  )

  return (
    <>
      <Hero />
      <Countdown />
      <AboutSection />
      <EventsSection />
      <HackathonSection />
      <CultivoSection />
      <UpdatesSection />
      <PeopleSection />
      <ContactSection />
    </>
  )
}

export default HomePage
