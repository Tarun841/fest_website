/*
 * Fest-wide facts. Per the design brief, anything not yet confirmed by the
 * committee stays `null` and renders as "To be announced" (or is hidden).
 * Never fill these with example values.
 */
export const TBA = 'To be announced'

export const SITE = {
  name: 'ZEITGEIST’26',
  motto: 'Beyond Classrooms. Into Experiences.', // hero tagline
  tagline: 'A National-Level Technical Carnival', // descriptor (About, footer, metadata)
  organiser: 'Department of Computer Science and Engineering',
  college: 'University College of Engineering Kakinada (UCEK)',
  university: 'Jawaharlal Nehru Technological University Kakinada (JNTUK)',
  shortOrg: 'Dept. of CSE · UCEK · JNTUK',

  // Confirmed facts only
  dates: null, // e.g. 'March 12–13, 2026' once approved
  startDateISO: '2026-12-23T00:00:00+05:30', // enables the countdown in the hero
  venue: 'UCEK, JNTUK Kakinada',

  // Registration: an approved external URL (no in-house portal in Part A).
  // While null, every Register CTA leads to the registration status note.
  registrationUrl: null,

  // Brochure email (committee to confirm it is active)
  email: 'zeitgeist2k26@gmail.com',

  address: [
    'Department of CSE, University College of Engineering Kakinada',
    'Jawaharlal Nehru Technological University Kakinada',
    'Kakinada, Andhra Pradesh 533003, India',
  ],
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=University+College+of+Engineering+Kakinada+JNTUK',
}

/** Where Register CTAs point: the approved URL, or the registration status note. */
export const REGISTER_LINK = SITE.registrationUrl ?? '/#registration'
export const REGISTER_IS_EXTERNAL = Boolean(SITE.registrationUrl)
