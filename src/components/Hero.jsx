import { motion } from 'framer-motion'
import { Star, MessageCircle, ArrowDown } from 'lucide-react'
import { business, whatsappUrl } from '../data/content'

const easeOut = [0.16, 1, 0.3, 1]

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-graphite-950 pt-28"
    >
      <div className="pointer-events-none absolute inset-0">
        <img
          src="/images/oficina-atelier.png"
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-[68%_50%] opacity-[0.55]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-graphite-950 via-graphite-950/85 to-graphite-950/30" />
        <div className="absolute inset-0 bg-radial-spot" />
        <div className="absolute inset-0 bg-gradient-to-t from-graphite-950 via-transparent to-graphite-950/50" />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl gap-12 px-6 pb-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8 lg:px-10">
        <div>
          <div className="relative overflow-hidden">
            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: easeOut }}
              className="font-display text-[2.75rem] leading-[1.05] tracking-tightest text-mist-50 sm:text-6xl lg:text-7xl"
            >
              Exclusividade e tecnologia
              <br />
              para proteger o seu <span className="relative inline-block text-cobalt-400">investimento.</span>
            </motion.h1>
            <motion.span
              aria-hidden
              initial={{ x: '-120%' }}
              animate={{ x: '220%' }}
              transition={{ duration: 1.4, delay: 0.5, ease: easeOut }}
              className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent"
            />
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: easeOut }}
            className="mt-7 max-w-xl text-lg text-mist-300"
          >
            Película, PPF, polimento e vitrificação com o rigor de quem entende
            que cada detalhe importa. Estética automotiva de alto padrão em Belo
            Horizonte.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: easeOut }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-cobalt-500 px-7 py-3.5 text-sm font-semibold text-graphite-950 shadow-glow transition-transform duration-300 hover:scale-[1.03] hover:bg-cobalt-400"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={2.25} />
              Agendar pelo WhatsApp
            </a>
            <a
              href="#servicos"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3.5 text-sm font-semibold text-mist-100 transition-colors duration-300 hover:border-cobalt-400/60 hover:text-cobalt-200"
            >
              Ver Serviços
              <ArrowDown className="h-4 w-4" strokeWidth={2.25} />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55, ease: easeOut }}
          className="flex items-start justify-start lg:items-center lg:justify-end"
        >
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-5 shadow-card backdrop-blur-md">
            <div className="flex items-center gap-3">
              <div className="flex" aria-hidden>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-cobalt-400 text-cobalt-400" />
                ))}
              </div>
              <span className="font-mono text-sm text-mist-100">
                {business.rating.value}
              </span>
            </div>
            <p className="mt-2 text-sm text-mist-300">
              <span className="font-mono text-mist-100">{business.rating.count}</span>{' '}
              avaliações no Google
            </p>
            <div className="mt-4 border-t border-white/10 pt-4">
              <p className="text-sm text-mist-300">
                <span className="font-mono text-mist-100">
                  {business.clientsServed}
                </span>{' '}
                clientes atendidos
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
