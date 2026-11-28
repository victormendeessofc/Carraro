import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Gallery from './components/Gallery'
import Services from './components/Services'
import Testimonials from './components/Testimonials'
import Location from './components/Location'
import Footer from './components/Footer'
import useLenis from './hooks/useLenis'

export default function App() {
  useLenis()

  return (
    <div className="min-h-screen bg-graphite-950">
      <Header />
      <main>
        <Hero />
        <About />
        <Gallery />
        <Services />
        <Testimonials />
        <Location />
      </main>
      <Footer />
    </div>
  )
}
