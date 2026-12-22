import { Navbar } from './components/Navbar/Navbar'
import { Footer } from './components/Footer/Footer'
import { Hero } from './sections/Hero/Hero'
import { About } from './sections/About/About'
import { Specialties } from './sections/Specialties/Specialties'
import { TechStack } from './sections/TechStack/TechStack'
import { Projects } from './sections/Projects/Projects'
import { Experience } from './sections/Experience/Experience'
import { Contact } from './sections/Contact/Contact'
import { useSmoothScroll } from './hooks/useSmoothScroll'

function App() {
  useSmoothScroll()

  return (
    <>
      <a href="#main-content" className="skip-link">
        Saltar al contenido principal
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <About />
        <Specialties />
        <TechStack />
        <Projects />
        <Experience />
        <Contact />
      </main>

      <Footer />
    </>
  )
}

export default App
