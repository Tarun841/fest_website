/*
 * Event content model (from the brief): slug, category, title, description,
 * facts, rules, rounds, awards, contacts, registration URL, status.
 *
 * Names, categories and descriptions follow the brochure. Eligibility,
 * guidelines and judging are general drafts for committee review.
 * Hard facts (date, venue, fee, team size, prizes, coordinators, deadline)
 * stay null -> "To be announced" until approved. Never put example values here.
 */

export const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'event', label: 'Events' },
  { id: 'contest', label: 'Contests' },
  { id: 'special', label: 'Special' },
]

export const CATEGORY_LABEL = {
  event: 'Technical event',
  contest: 'Contest',
  special: 'Special activity',
}

// status: 'draft' | 'announced' | 'open' | 'closed'
const TBA_FACTS = { date: null, venue: null, fee: null, teamSize: null, duration: null }

const COMMON_ELIGIBILITY = [
  'Open to undergraduate and postgraduate students from any recognised institution.',
  'Carry a valid college ID card on the day of the event.',
]

const COMMON_RULES = [
  'Report to the venue before the start time; late entries may not be admitted.',
  'Use of unfair means, plagiarism or outside help leads to disqualification.',
  'The decision of the judges and event coordinators is final.',
]

export const EVENTS = [
  // ---------- Events ----------
  {
    slug: 'techopedia',
    category: 'event',
    icon: 'quiz',
    title: 'Techopedia',
    pitch: 'A technical quiz across the world of computer science.',
    description:
      'Explore the world of computer science through an exciting quiz. Challenge your technical knowledge, logical thinking and aptitude.',
    about:
      'Techopedia tests how well you know computing — from fundamentals and programming to emerging technologies and tech trivia. Questions reward clear reasoning as much as recall.',
    eligibility: [...COMMON_ELIGIBILITY, 'Basic knowledge of computer science concepts is recommended.'],
    bring: ['College ID card', 'A charged laptop or phone, if the quiz is conducted online'],
    format: [
      'A preliminary round of objective questions to shortlist finalists.',
      'A final round with progressively harder, time-bound questions.',
    ],
    rules: COMMON_RULES,
    judging: ['Correct answers', 'Time taken (used as a tie-breaker)'],
    facts: TBA_FACTS,
    status: 'announced',
  },
  {
    slug: 'code-trace',
    category: 'event',
    icon: 'code',
    title: 'Code Trace',
    pitch: 'Read the code. Predict the output. Beat the clock.',
    description:
      'Analyse code snippets and predict their exact outputs. Test your programming logic and code-tracing skills against the clock.',
    about:
      'Code Trace is about understanding code without running it. You will trace loops, recursion, pointers and edge cases to work out exactly what a program prints.',
    eligibility: [...COMMON_ELIGIBILITY, 'Familiarity with at least one of C, C++, Java or Python.'],
    bring: ['College ID card', 'Pen for any written rounds'],
    format: [
      'Output-prediction questions on short snippets.',
      'A final round on longer programs with tricky edge cases.',
    ],
    rules: [...COMMON_RULES, 'No compilers, IDEs or internet access during the rounds.'],
    judging: ['Accuracy of predicted outputs', 'Time taken (tie-breaker)'],
    facts: TBA_FACTS,
    status: 'announced',
  },
  {
    slug: 'math-mania',
    category: 'event',
    icon: 'math',
    title: 'Math Mania',
    pitch: 'Puzzles and rapid-fire maths for quick, logical minds.',
    description:
      'Challenge your mathematical skills with exciting puzzles and rapid-fire questions. Race against the clock with speed, accuracy and logical thinking.',
    about:
      'Math Mania blends number puzzles, logical reasoning and quick calculation. It is built for participants who enjoy solving problems fast and accurately.',
    eligibility: COMMON_ELIGIBILITY,
    bring: ['College ID card', 'Pen and pencil'],
    format: ['A written puzzle round.', 'A rapid-fire final round for the top scorers.'],
    rules: [...COMMON_RULES, 'Calculators and electronic devices are not permitted.'],
    judging: ['Correct answers', 'Speed in the rapid-fire round'],
    facts: TBA_FACTS,
    status: 'announced',
  },
  {
    slug: 'cryptic-hunt',
    category: 'event',
    icon: 'key',
    title: 'Cryptic Hunt',
    pitch: 'Decode the clues. Uncover the trail. Race to victory.',
    description:
      'Decode cryptographic puzzles and uncover hidden clues. Challenge your logical thinking and problem-solving skills in a race to victory.',
    about:
      'Cryptic Hunt is a clue-by-clue chase through ciphers, riddles and hidden patterns. Each solved clue unlocks the next — the first to the finish wins.',
    eligibility: COMMON_ELIGIBILITY,
    bring: ['College ID card', 'A charged smartphone, if clues are shared online'],
    format: ['Sequential clue levels of increasing difficulty.', 'A final decoding challenge.'],
    rules: [...COMMON_RULES, 'Sharing clues or answers with other teams is not allowed.'],
    judging: ['Levels completed', 'Time taken to finish'],
    facts: TBA_FACTS,
    status: 'announced',
  },

  // ---------- Contests ----------
  {
    slug: 'algo-arena',
    category: 'contest',
    icon: 'algo',
    title: 'Algo Arena',
    pitch: 'Solve algorithmic challenges with logic and efficiency.',
    description: 'Solve algorithmic challenges with logic and efficiency.',
    about:
      'Algo Arena is a competitive programming contest. Solve a set of algorithmic problems within the time limit — correct, efficient solutions score highest.',
    eligibility: [...COMMON_ELIGIBILITY, 'Comfort with data structures and algorithms in a supported language.'],
    bring: ['College ID card', 'A laptop, if the contest is held on your own device'],
    format: [
      'Problems of increasing difficulty, solved on an online judge.',
      'Solutions are evaluated automatically against hidden test cases.',
    ],
    rules: [...COMMON_RULES, 'Only the permitted languages and documentation may be used.'],
    judging: ['Number of problems solved', 'Penalty time for incorrect submissions'],
    facts: TBA_FACTS,
    status: 'announced',
  },
  {
    slug: 'typing-titans',
    category: 'contest',
    icon: 'keyboard',
    title: 'Typing Titans',
    pitch: 'Race against time with speed and accuracy.',
    description: 'Race against time with speed and typing accuracy.',
    about:
      'Typing Titans measures how fast — and how accurately — you can type. Short timed tests decide who has the quickest fingers at the fest.',
    eligibility: COMMON_ELIGIBILITY,
    bring: ['College ID card'],
    format: ['Timed typing tests on provided systems.', 'A head-to-head final for the fastest typists.'],
    rules: [...COMMON_RULES, 'Only the provided systems and keyboards may be used.'],
    judging: ['Net words per minute', 'Accuracy percentage'],
    facts: TBA_FACTS,
    status: 'announced',
  },
  {
    slug: 'web-wizards',
    category: 'contest',
    icon: 'web',
    title: 'Web Wizards',
    pitch: 'Design responsive webpages with creativity and precision.',
    description: 'Design responsive webpages with creativity, accuracy and functionality.',
    about:
      'Web Wizards challenges you to build a responsive webpage from a given brief. Design quality, accuracy to the brief and working functionality all count.',
    eligibility: [...COMMON_ELIGIBILITY, 'Working knowledge of HTML, CSS and JavaScript.'],
    bring: ['College ID card', 'A laptop with a code editor installed'],
    format: ['A design brief is shared at the start.', 'Build and submit within the time limit.'],
    rules: [...COMMON_RULES, 'Work must be created during the contest; templates are not allowed.'],
    judging: ['Visual design', 'Responsiveness', 'Functionality', 'Accuracy to the brief'],
    facts: TBA_FACTS,
    status: 'announced',
  },
  {
    slug: 'open-mic',
    category: 'contest',
    icon: 'mic',
    title: 'Open Mic',
    pitch: 'Your words, your stage.',
    description: 'Express your creativity and captivate the audience with your words.',
    about:
      'Open Mic is a stage for poetry, storytelling, stand-up and spoken word. Bring an original piece and make the audience feel it.',
    eligibility: COMMON_ELIGIBILITY,
    bring: ['College ID card', 'Your script or notes, if needed'],
    format: ['Each participant performs within a fixed time slot.'],
    rules: [...COMMON_RULES, 'Content must be original and free of offensive material.'],
    judging: ['Content and originality', 'Delivery and stage presence', 'Audience engagement'],
    facts: TBA_FACTS,
    status: 'announced',
  },
  {
    slug: 'content-crafters',
    category: 'contest',
    icon: 'camera',
    title: 'Content Crafters',
    pitch: 'Capture stunning moments. Show your eye.',
    description: 'Capture stunning moments and showcase your photography skills.',
    about:
      'Content Crafters is a photography contest. Capture the spirit of the fest and submit your best shots on the given theme.',
    eligibility: COMMON_ELIGIBILITY,
    bring: ['College ID card', 'Camera or smartphone'],
    format: ['A theme is announced at the start.', 'Shoot during the contest window and submit your entries.'],
    rules: [
      ...COMMON_RULES,
      'Photos must be taken during the contest window.',
      'Only basic edits (exposure, crop, colour) are allowed; no composites.',
    ],
    judging: ['Relevance to the theme', 'Composition', 'Creativity', 'Technical quality'],
    facts: TBA_FACTS,
    status: 'announced',
  },
  {
    slug: 'mind-maze',
    category: 'contest',
    icon: 'brain',
    title: 'Mind Maze',
    pitch: 'Puzzles and brain teasers to stretch your intellect.',
    description: 'Challenge your intellect with exciting puzzles and brain teasers.',
    about:
      'Mind Maze is a run of logic puzzles, lateral-thinking problems and brain teasers. Think differently to find the way out.',
    eligibility: COMMON_ELIGIBILITY,
    bring: ['College ID card', 'Pen'],
    format: ['A written puzzle round.', 'A final round of timed brain teasers.'],
    rules: COMMON_RULES,
    judging: ['Puzzles solved', 'Time taken (tie-breaker)'],
    facts: TBA_FACTS,
    status: 'announced',
  },

  // ---------- Special activities (dedicated pages) ----------
  {
    slug: 'hackathon',
    category: 'special',
    icon: 'rocket',
    title: 'Hackathon',
    pitch: 'Build solutions with technology and innovation.',
    description:
      'Technology is reshaping the way we work, communicate and solve everyday challenges. Build something that matters.',
    page: '/#hackathon',
    facts: TBA_FACTS,
    status: 'announced',
  },
  {
    slug: 'cultivo',
    category: 'special',
    icon: 'dance',
    title: 'Cultivo',
    pitch: 'Solo and group dance — the cultural heart of Zeitgeist.',
    description:
      'Our vibrant cultural fest where participants express themselves through captivating solo and group dance performances.',
    page: '/#cultivo',
    facts: TBA_FACTS,
    status: 'announced',
  },
]

export const getEvent = (slug) => EVENTS.find((e) => e.slug === slug)

/** Link for an event card: special activities have their own pages. */
export const eventLink = (event) => event.page ?? `/events/${event.slug}`

export const FEATURED_SLUGS = ['techopedia', 'code-trace', 'algo-arena', 'web-wizards', 'cryptic-hunt', 'mind-maze']
