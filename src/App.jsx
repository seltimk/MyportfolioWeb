import Header from './components/Header'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Journey from './sections/Journey'
import Gallery from './sections/Gallery'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Highlights from './sections/Highlights'
import Writing from './sections/Writing'
import Contact from './sections/Contact'
import { portfolio } from './data/portfolio'
import { useTheme } from './hooks/useTheme'

export default function App() {
  const [theme, toggleTheme] = useTheme()

  return (
    <>
      <Header theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero data={portfolio} />
        <About data={portfolio} />
        <Journey data={portfolio} />
        <Gallery />
        <Skills data={portfolio} />
        <Projects data={portfolio} />
        <Highlights data={portfolio} />
        <Writing data={portfolio} />
        <Contact data={portfolio} />
      </main>
      <Footer data={portfolio} />
    </>
  )
}
