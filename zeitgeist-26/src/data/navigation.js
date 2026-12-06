// Most links scroll to sections on the home page; Events, Hackathon and Cultivo are their own pages.
// `id` is the section's element id (used for scroll-spy highlighting).
export const NAV_LINKS = [
  { label: 'Home', id: 'home', to: '/#home' },
  { label: 'About', id: 'about', to: '/#about' },
  { label: 'Events', id: 'events', to: '/events' },
  { label: 'Hackathon', id: 'hackathon', to: '/hackathon' },
  { label: 'Schedule', id: 'schedule', to: '/#schedule' },
  { label: 'Gallery', id: 'gallery', to: '/#gallery' },
]

export const MORE_LINKS = [
  { label: 'Cultivo', id: 'cultivo', to: '/cultivo' },
  { label: 'Team', id: 'team', to: '/#team' },
  { label: 'Sponsors', id: 'sponsors', to: '/#sponsors' },
  { label: 'Contact & FAQs', id: 'contact', to: '/#contact' },
]

const ALL_LINKS = [...NAV_LINKS, ...MORE_LINKS]
// home-page sections only (scroll spy); the rest are separate pages
export const SECTION_IDS = ALL_LINKS.filter((l) => l.to.startsWith('/#')).map((l) => l.id)
export const PAGE_LINKS = ALL_LINKS.filter((l) => !l.to.startsWith('/#'))
