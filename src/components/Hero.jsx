import { Component, Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { Star, MessageCircle, ArrowDown } from 'lucide-react'
import { business, services, whatsappFor } from '../data/content'

// A cena 3D vem num arquivo separado, carregado depois do texto do hero.
const CarScene = lazy(() => import('./CarScene'))

const photoAlt =
  'Camaro laranja dentro da oficina da Carraro, sob o teto de luzes hexagonais, com um profissional da equipe ao lado'

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

// Se o 3D falhar (modelo não carrega, driver de vídeo), mostra a foto real no lugar.
class SceneBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

function PhotoFallback() {
  return (
    <div className="absolute inset-0 flex items-center justify-center lg:justify-end lg:pr-10">
      <img
        src="/images/oficina-atelier.webp"
        srcSet="/images/oficina-atelier-480.webp 480w, /images/oficina-atelier.webp 651w"
        sizes="(min-width: 1024px) 40vw, 100vw"
        alt={photoAlt}
        className="h-full w-full object-cover object-[50%_42%] lg:h-[78%] lg:w-auto lg:rounded-[1.25rem]"
      />
    </div>
  )
}

export default function Hero() {
  const [picked, setPicked] = useState([])
  const reduce = useReducedMotion()
  const sectionRef = useRef(null)
  const scroll = useRef(0)
  const [active, setActive] = useState(true)
  const [ready, setReady] = useState(false)
  const [wide, setWide] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true,
  )
  const [gl] = useState(() => (typeof window !== 'undefined' ? hasWebGL() : false))
  const onReady = useCallback(() => setReady(true), [])

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const onChange = () => setWide(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // Só desenha a cena enquanto o hero está na tela, e passa o quanto já rolou (0 a 1).
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return undefined
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting))
    io.observe(el)
    const onScroll = () => {
      const h = el.offsetHeight || 1
      scroll.current = Math.min(1, Math.max(0, window.scrollY / h))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const toggle = (msg) =>
    setPicked((list) =>
      list.includes(msg) ? list.filter((m) => m !== msg) : [...list, msg],
    )

  // Mantém a ordem da lista de serviços, não a ordem dos cliques.
  const chosen = services.filter((s) => picked.includes(s.msg)).map((s) => s.msg)
  const cta =
    chosen.length === 0
      ? 'Agendar pelo WhatsApp'
      : chosen.length === 1
        ? 'Pedir orçamento'
        : `Pedir orçamento (${chosen.length})`

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="relative overflow-hidden bg-graphite-950 lg:flex lg:min-h-[100svh] lg:items-center"
    >
      {/* Palco do carro: no celular ocupa o topo; no desktop, a tela toda atrás do texto. */}
      <div className="relative h-[48svh] min-h-[300px] sm:h-[56svh] lg:absolute lg:inset-0 lg:h-auto">
        {gl ? (
          <SceneBoundary fallback={<PhotoFallback />}>
            <Suspense fallback={null}>
              <div
                className={`absolute inset-0 transition-opacity duration-[1200ms] ease-out ${
                  ready ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <CarScene
                  reduce={!!reduce}
                  active={active}
                  scroll={scroll}
                  wide={wide}
                  onReady={onReady}
                />
              </div>
            </Suspense>
          </SceneBoundary>
        ) : (
          <PhotoFallback />
        )}
        {/* Leitura do texto: escurece a esquerda no desktop e a base no celular. */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-graphite-950 to-transparent lg:inset-y-0 lg:left-0 lg:right-auto lg:h-auto lg:w-[55%] lg:bg-gradient-to-r" />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl px-6 pb-14 lg:grid-cols-12 lg:px-10 lg:pb-16 lg:pt-28">
        <div className="-mt-8 sm:mt-0 lg:col-span-6">
          <h1
            data-enter
            className="font-display text-[2.05rem] font-semibold leading-[1.04] tracking-[-0.035em] text-mist-50 sm:text-5xl lg:text-[3.9rem]"
          >
            Exclusividade e tecnologia para proteger o seu{' '}
            <span className="font-serif text-[1.12em] font-medium italic tracking-normal text-brand-400">
              investimento.
            </span>
          </h1>

          <p
            data-enter
            style={{ '--d': '90ms' }}
            className="mt-5 max-w-xl text-base leading-relaxed text-mist-300 lg:mt-7 lg:text-lg"
          >
            Película, PPF, polimento e vitrificação com o rigor de quem entende que
            cada detalhe importa. Estética automotiva de alto padrão em Belo Horizonte.
          </p>

          <div data-enter style={{ '--d': '180ms' }} className="mt-7 lg:mt-10">
            <p id="servicos-hero" className="text-sm font-semibold text-mist-100">
              O que o seu carro precisa?
            </p>
            <div
              role="group"
              aria-labelledby="servicos-hero"
              className="mt-3 flex flex-wrap gap-2"
            >
              {services.map((s) => (
                <button
                  key={s.msg}
                  type="button"
                  className="chip bg-graphite-950/60 backdrop-blur-sm"
                  aria-pressed={picked.includes(s.msg)}
                  onClick={() => toggle(s.msg)}
                >
                  {s.short}
                </button>
              ))}
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={whatsappFor(chosen)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary min-w-[15rem] px-7"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={2.25} aria-hidden />
                {cta}
              </a>
              <a href="#servicos" className="btn btn-ghost hidden px-7 sm:inline-flex">
                Ver serviços
                <ArrowDown className="h-4 w-4" strokeWidth={2.25} aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Nota do Google: canto inferior direito no desktop, pílula sobre o palco no celular. */}
      <a
        href={business.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        data-enter
        style={{ '--d': '700ms' }}
        className="absolute right-4 top-[calc(72px+0.75rem)] flex min-h-[44px] items-center gap-2 rounded-full border border-white/10 bg-graphite-950/85 px-3.5 text-xs text-mist-100 backdrop-blur transition-transform duration-200 ease-out hover:-translate-y-0.5 lg:bottom-12 lg:right-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))] lg:top-auto lg:gap-4 lg:rounded-2xl lg:bg-graphite-900/90 lg:px-5 lg:py-4"
      >
        <Star className="h-3.5 w-3.5 fill-brand-500 text-brand-500 lg:hidden" aria-hidden />
        <span className="font-mono lg:text-3xl lg:font-medium lg:text-mist-50">
          {business.rating.value}
        </span>
        <span className="text-mist-300 lg:hidden">· {business.rating.count} avaliações</span>
        <span className="hidden lg:block">
          <span className="flex" aria-hidden>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-3.5 w-3.5 fill-brand-500 text-brand-500" />
            ))}
          </span>
          <span className="mt-1 block text-xs text-mist-300">
            <span className="font-mono text-mist-100">{business.rating.count}</span> avaliações
            no Google
          </span>
        </span>
      </a>
    </section>
  )
}
