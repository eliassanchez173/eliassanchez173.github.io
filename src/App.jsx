import Nav from './components/Nav'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Stack from './components/Stack'
import About from './components/About'
import Contact, { Footer } from './components/Contact'

function App() {
  return (
    <div className="min-h-screen bg-[var(--color-bg)]">
      <Nav />
      <main>
        <Hero />
        <Projects />
        <Stack />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
