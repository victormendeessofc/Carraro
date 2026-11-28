import { motion } from 'framer-motion'
import {
  Layers,
  ShieldHalf,
  Sparkles,
  Droplets,
  SprayCan,
  CircleDot,
} from 'lucide-react'
import { services } from '../data/content'

const icons = { Layers, ShieldHalf, Sparkles, Droplets, SprayCan, CircleDot }

const spans = [
  'lg:col-span-2 lg:row-span-2',
  'lg:col-span-2',
  'lg:col-span-1',
  'lg:col-span-1',
  'lg:col-span-2',
  'lg:col-span-2',
]

const easeOut = [0.16, 1, 0.3, 1]

export default function Services() {
  return (
    <section id="servicos" className="bg-graphite-900/40 py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: easeOut }}
          className="max-w-2xl font-display text-4xl leading-tight text-mist-50 sm:text-5xl"
        >
          Serviços pensados para cada camada do carro.
        </motion.h2>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-flow-dense lg:auto-rows-[minmax(180px,auto)] lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = icons[service.icon]
            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: (index % 3) * 0.08, ease: easeOut }}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/8 bg-graphite-850/70 p-7 transition-all duration-300 hover:border-cobalt-500/50 hover:bg-graphite-850 ${
                  spans[index] ?? ''
                } ${service.featured ? 'lg:p-9' : ''}`}
              >
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-cobalt-500/0 blur-2xl transition-colors duration-500 group-hover:bg-cobalt-500/20"
                />
                <div className="relative">
                  <Icon
                    className="h-7 w-7 text-cobalt-400"
                    strokeWidth={1.6}
                  />
                  {service.subtitle && (
                    <span className="mt-4 block font-mono text-[0.7rem] uppercase tracking-[0.18em] text-mist-400">
                      {service.subtitle}
                    </span>
                  )}
                  <h3
                    className={`mt-2 font-display text-mist-50 ${
                      service.featured ? 'text-2xl lg:text-3xl' : 'text-xl'
                    }`}
                  >
                    {service.title}
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-mist-300">
                    {service.description}
                  </p>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
