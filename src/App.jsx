import Header from './components/Header'
import Hero from './components/Hero'
import Facts from './components/Facts'
import Services from './components/Services'
import About from './components/About'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import Location from './components/Location'
import BookingBand from './components/BookingBand'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import useLenis from './hooks/useLenis'

export default function App() {
  useLenis()

  return (
    <div className="min-h-screen bg-graphite-950">
      <a
        href="#conteudo"
        className="sr-only z-[60] rounded-full bg-brand-500 px-5 py-3 text-sm font-semibold text-graphite-950 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Facts />
        <Services />
        <About />
        <Gallery />
        <Testimonials />
        <Location />
        <BookingBand />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  )
}
