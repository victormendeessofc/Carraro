import { motion } from 'framer-motion'
import { Star, BadgeCheck, ExternalLink } from 'lucide-react'
import { business, testimonials } from '../data/content'

const easeOut = [0.16, 1, 0.3, 1]

export default function Testimonials() {
  return (
    <section id="avaliacoes" className="bg-graphite-950 py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: easeOut }}
          >
            <h2 className="max-w-xl font-display text-4xl leading-tight text-mist-50 sm:text-5xl">
              O que fica depois que o carro sai daqui.
            </h2>
            <div className="mt-5 flex items-center gap-3">
              <div className="flex" aria-hidden>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-cobalt-400 text-cobalt-400" />
                ))}
              </div>
              <span className="font-mono text-lg text-mist-50">{business.rating.value}</span>
              <span className="text-sm text-mist-400">
                de 5 · <span className="font-mono">{business.rating.count}</span> avaliações no
                Google
              </span>
            </div>
          </motion.div>

          <a
            href={business.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-cobalt-300 transition-colors hover:text-cobalt-200"
          >
            Ver todas as avaliações no Google
            <ExternalLink className="h-3.5 w-3.5" strokeWidth={2.25} />
          </a>
        </div>

        <div className="mt-14 -mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 lg:mx-0 lg:px-0">
          {testimonials.map((t, index) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: (index % 4) * 0.06, ease: easeOut }}
              className="flex w-[300px] shrink-0 snap-start flex-col justify-between rounded-2xl border border-white/8 bg-graphite-850/70 p-6 sm:w-[340px]"
            >
              <div>
                <div className="flex" aria-hidden>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-cobalt-400 text-cobalt-400" />
                  ))}
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-mist-200">
                  “{t.text}”
                </blockquote>
              </div>
              <figcaption className="mt-6 flex items-center gap-1.5 text-xs text-mist-400">
                <span className="font-semibold text-mist-100">{t.name}</span>
                {t.localGuide && (
                  <BadgeCheck className="h-3.5 w-3.5 text-cobalt-400" strokeWidth={2} />
                )}
                <span className="text-mist-500">· {t.timeAgo}</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
