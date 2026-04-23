import { Header } from './components/Header/Header'
import { Hero } from './components/Hero/Hero'
import { PortalCards } from './components/PortalCards/PortalCards'
import { About } from './components/About/About'
import { Footer } from './components/Footer/Footer'

function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to main content</a>
      <Header />
      <main id="main">
        <Hero />
        <PortalCards />
        <About />
      </main>
      <Footer />
    </>
  )
}

export default App
