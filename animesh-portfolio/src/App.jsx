import Navbar from './components/Navbar'
import Hero from './components/Hero'
import { About, Skills, Experience, Projects, Education, Certifications, Contact, Footer } from './components/index.jsx'

export default function App() {
  const isDark = true

  return (
    <div className="dark">
      <Navbar isDark={isDark} />
      <main>
        <Hero isDark={isDark} />
        <About isDark={isDark} />
        <Skills isDark={isDark} />
        <Experience isDark={isDark} />
        <Projects isDark={isDark} />
        <Education isDark={isDark} />
        <Certifications isDark={isDark} />
        <Contact isDark={isDark} />
      </main>
      <Footer isDark={isDark} />
    </div>
  )
}
