// One-page site: links scroll to sections on the home page.
// `id` is the section's element id (used for scroll-spy highlighting).
export const NAV_LINKS = [
  { label: 'Home', id: 'home', to: '/#home' },
  { label: 'About', id: 'about', to: '/#about' },
  { label: 'Events', id: 'events', to: '/#events' },
  { label: 'Hackathon', id: 'hackathon', to: '/#hackathon' },
  { label: 'Schedule', id: 'schedule', to: '/#schedule' },
  { label: 'Gallery', id: 'gallery', to: '/#gallery' },
]

export const MORE_LINKS = [
  { label: 'Cultivo', id: 'cultivo', to: '/#cultivo' },
  { label: 'Team', id: 'team', to: '/#team' },
  { label: 'Sponsors', id: 'sponsors', to: '/#sponsors' },
  { label: 'Contact & FAQs', id: 'contact', to: '/#contact' },
]

export const SECTION_IDS = [...NAV_LINKS, ...MORE_LINKS].map((l) => l.id)
