import { useState } from 'react'
import Logo from '../components/common/Logo/Logo.jsx'
import poster from '../assets/images/hero-ribbon-1990.webp'
import emblem from '../assets/brand/zeitgeist-shading.webp'

const tracks = [
  { name: 'Code', title: 'Think in algorithms', description: 'Practice breaking a challenge into smaller problems, testing edge cases, and explaining your solution.' },
  { name: 'Build', title: 'Make an idea tangible', description: 'Start with a useful problem, build a focused prototype, and prepare a short demonstration of what it can do.' },
  { name: 'Compete', title: 'Work under a deadline', description: 'Bring teammates with different strengths and plan how to divide the work, test it, and present the result.' },
]

function SceneSlot() {
  return <div className="chapter-scene" data-scene-slot aria-hidden="true" />
}

export default function Festival() {
  const [track, setTrack] = useState(0)

  return (
    <>
      <section id="about" className="chapter chapter-about">
        <div className="chapter-panel">
          <p className="chapter-label">About the fest</p>
          <h2>A carnival for<br />curious minds.</h2>
          <p>ZEITGEIST’26 is a national-level technical carnival organized by the Department of Computer Science and Engineering at UCEK, JNTUK.</p>
          <a className="chapter-link" href="#events">Find your challenge</a>
        </div>
        <SceneSlot />
      </section>
      <section id="events" className="chapter chapter-right chapter-events" data-track={track}>
        <div className="chapter-panel">
          <p className="chapter-label">Events</p>
          <h2>Find your challenge.</h2>
          <div className="track-picker" aria-label="Explore event themes" role="group">
            {tracks.map(({ name }, index) => (
              <button key={name} type="button" aria-pressed={track === index} onClick={() => setTrack(index)}>{name}</button>
            ))}
          </div>
          <div className="track-description" aria-live="polite">
            <h3>{tracks[track].title}</h3>
            <p>{tracks[track].description}</p>
          </div>
          <p className="chapter-note">Event names, rules, and timings are to be announced.</p>
        </div>
        <SceneSlot />
      </section>
      <section id="workshops" className="chapter chapter-workshops">
        <div className="chapter-panel">
          <p className="chapter-label">Workshops</p>
          <h2>Learn by making.</h2>
          <p>Workshop topics, prerequisites, and session timings will be posted here once announced.</p>
          <a className="chapter-link" href="#register">See participation details</a>
        </div>
        <SceneSlot />
      </section>
      <section id="gallery" className="chapter chapter-right chapter-gallery">
        <div className="chapter-panel">
          <p className="chapter-label">Gallery</p>
          <h2>Festival artwork.</h2>
          <div className="artwork">
            <a href={poster}><img src={poster} alt="View the cyan and purple ribbon artwork" loading="lazy" /></a>
            <a href={emblem} aria-label="View the Zeitgeist emblem artwork"><Logo title="" /></a>
          </div>
        </div>
        <SceneSlot />
      </section>
      <section id="register" className="chapter chapter-register">
        <div className="chapter-panel">
          <p className="chapter-label">Registration</p>
          <h2>Registration details coming soon.</h2>
          <p>The registration link, deadlines, and participation details will be posted here once announced.</p>
          <a className="chapter-link" href="#events">Explore event themes</a>
        </div>
        <SceneSlot />
      </section>
      <footer id="contact" className="festival-footer">
        <Logo title="" />
        <div><strong>ZEITGEIST’26</strong><p>Organized by the Department of CSE, UCEK, JNTUK.</p></div>
        <a className="chapter-link" href="#home">Back to top</a>
      </footer>
    </>
  )
}
