import { useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { Star, BadgeCheck, ArrowUpRight, Pause, Play } from 'lucide-react'
import { business, testimonials } from '../data/content'

function Card({ t }) {
  return (
    <figure className="flex w-[290px] shrink-0 flex-col justify-between rounded-2xl border border-white/[0.08] bg-graphite-850 p-6 sm:w-[340px]">
      <div>
        <div className="flex" aria-hidden>
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-3.5 w-3.5 fill-brand-500 text-brand-500" />
          ))}
        </div>
        <blockquote className="mt-4 text-[0.95rem] leading-relaxed text-mist-100">
          “{t.text}”
        </blockquote>
      </div>
      <figcaption className="mt-6 flex flex-wrap items-center gap-x-1.5 text-xs text-mist-300">
        <span className="font-semibold text-mist-50">{t.name}</span>
        {t.localGuide && (
          <BadgeCheck className="h-3.5 w-3.5 text-brand-400" strokeWidth={2} aria-label="Local Guide" />
        )}
        <span>· {t.timeAgo}</span>
      </figcaption>
    </figure>
  )
}

export default function Testimonials() {
  const reduce = useReducedMotion()
  const [paused, setPaused] = useState(false)

  return (
    <section id="avaliacoes" className="bg-graphite-950 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h2 className="font-display text-[2rem] font-semibold leading-[1.08] tracking-[-0.035em] text-mist-50 sm:text-5xl">
              O que fica depois que o carro sai daqui.
            </h2>
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="flex" aria-hidden>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-brand-500 text-brand-500" />
                ))}
              </span>
              <span className="font-mono text-lg text-mist-50">{business.rating.value}</span>
              <span className="text-sm text-mist-300">
                de 5, com <span className="font-mono">{business.rating.count}</span> avaliações
                no Google
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 lg:col-span-4 lg:justify-self-end">
            <a
              href={business.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost px-5"
            >
              Ver todas no Google
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.25} aria-hidden />
            </a>
            {!reduce && (
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-pressed={paused}
                aria-label={paused ? 'Continuar a faixa de avaliações' : 'Pausar a faixa de avaliações'}
                className="btn btn-ghost w-12 px-0"
              >
                {paused ? (
                  <Play className="h-4 w-4" strokeWidth={2.25} aria-hidden />
                ) : (
                  <Pause className="h-4 w-4" strokeWidth={2.25} aria-hidden />
                )}
              </button>
            )}
          </div>
        </div>
      </div>

      {reduce ? (
        <div className="mx-auto mt-12 flex max-w-7xl snap-x gap-5 overflow-x-auto px-6 pb-4 lg:px-10">
          {testimonials.map((t) => (
            <Card key={t.name} t={t} />
          ))}
        </div>
      ) : (
        <div
          className="marquee mt-12 overflow-hidden lg:mt-16"
          data-paused={paused}
          style={{
            maskImage: 'linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent)',
            WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent)',
          }}
        >
          <div className="marquee-track flex w-max gap-5">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex gap-5" aria-hidden={copy === 1}>
                {testimonials.map((t) => (
                  <Card key={`${copy}-${t.name}`} t={t} />
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
