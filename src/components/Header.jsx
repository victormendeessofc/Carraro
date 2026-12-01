import { useEffect, useState } from 'react'
import { Menu, X, MessageCircle } from 'lucide-react'
import { navLinks, whatsappUrl } from '../data/content'
import Logo from './Logo'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || open
          ? 'border-white/[0.06] bg-graphite-950/90 backdrop-blur-md'
          : 'border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-6 lg:px-10">
        <a
          href="#inicio"
          aria-label="Carraro Centro Automotivo, voltar ao início"
          className="text-[1.7rem]"
          onClick={() => setOpen(false)}
        >
          <Logo />
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-2 text-sm text-mist-200 transition-colors duration-200 hover:text-mist-50"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary hidden min-h-[44px] px-5 lg:inline-flex"
        >
          <MessageCircle className="h-4 w-4" strokeWidth={2.25} aria-hidden />
          Agendar pelo WhatsApp
        </a>

        <button
          type="button"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          aria-controls="menu-celular"
          onClick={() => setOpen((v) => !v)}
          className="-mr-2 flex h-11 w-11 items-center justify-center text-mist-100 lg:hidden"
        >
          {open ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
        </button>
      </div>

      {/* Menu do celular em tela cheia. */}
      <div
        id="menu-celular"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-[72px] overflow-y-auto bg-graphite-950 px-6 pb-10 pt-4 lg:hidden"
      >
        <nav aria-label="Menu" className="flex flex-col">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="border-b border-white/[0.06] py-5 font-display text-2xl text-mist-50"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary mt-8 w-full"
        >
          <MessageCircle className="h-4 w-4" strokeWidth={2.25} aria-hidden />
          Agendar pelo WhatsApp
        </a>
      </div>
    </header>
  )
}
