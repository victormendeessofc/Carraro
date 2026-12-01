import { useEffect, useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { whatsappUrl } from '../data/content'

// Só aparece depois que o hero sai da tela (para não cobrir os botões dele) e some
// quando o bloco de fechamento, que já tem o botão do WhatsApp, está à vista.
export default function FloatingWhatsApp() {
  const [pastHero, setPastHero] = useState(false)
  const [atClose, setAtClose] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('inicio')
    const close = document.getElementById('contato')
    const observers = []
    if (hero) {
      const io = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting))
      io.observe(hero)
      observers.push(io)
    }
    if (close) {
      const io = new IntersectionObserver(([e]) => setAtClose(e.isIntersecting))
      io.observe(close)
      observers.push(io)
    }
    return () => observers.forEach((io) => io.disconnect())
  }, [])

  const show = pastHero && !atClose

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 p-3 transition-[transform,opacity] duration-300 ease-out lg:inset-x-auto lg:right-6 lg:bottom-6 lg:p-0 ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
      }`}
      aria-hidden={!show}
    >
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={show ? 0 : -1}
        aria-label="Agendar pelo WhatsApp"
        className="btn btn-primary w-full shadow-lift lg:h-14 lg:w-14 lg:px-0"
      >
        <MessageCircle className="h-5 w-5 lg:h-6 lg:w-6" strokeWidth={2.25} aria-hidden />
        {/* No desktop fica só o ícone, para não cobrir os links do lado direito. */}
        <span className="lg:sr-only">Agendar pelo WhatsApp</span>
      </a>
    </div>
  )
}
