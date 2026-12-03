import Navbar from './components/layout/Navbar/Navbar.jsx'
import Hero from './sections/Hero/Hero.jsx'
import { useDesignScale } from './hooks/useDesignScale.js'

function App() {
  useDesignScale()

  return (
    <>
      <Navbar />
      <main>
        <Hero />
      </main>
    </>
  )
}

export default App
