import { motion } from 'framer-motion'
import { MapPin, Clock, Navigation } from 'lucide-react'
import { business, hours } from '../data/content'

const easeOut = [0.16, 1, 0.3, 1]

const mapQuery = encodeURIComponent(
  `${business.address.street}, ${business.address.neighborhood}, ${business.address.city}, ${business.address.zip}`,
)

export default function Location() {
  return (
    <section id="localizacao" className="bg-graphite-900/40 py-28 lg:py-36">
      <div className="mx-auto grid max-w-7xl gap-4 px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: easeOut }}
          className="flex flex-col justify-between rounded-2xl border border-white/8 bg-graphite-850/70 p-8 lg:p-10"
        >
          <div>
            <h2 className="font-display text-4xl leading-tight text-mist-50 sm:text-5xl">
              Venha ver de perto.
            </h2>

            <div className="mt-8 flex gap-4">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-cobalt-400" strokeWidth={1.75} />
              <p className="text-sm leading-relaxed text-mist-300">
                {business.address.street}
                <br />
                {business.address.neighborhood}, {business.address.city}
                <br />
                <span className="font-mono text-mist-400">{business.address.zip}</span>
              </p>
            </div>

            <div className="mt-6 flex gap-4">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-cobalt-400" strokeWidth={1.75} />
              <ul className="space-y-1.5 text-sm text-mist-300">
                {hours.map((h) => (
                  <li key={h.days} className="flex gap-2">
                    <span className="text-mist-100">{h.days}:</span>
                    <span>{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <a
            href={business.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-mist-100 transition-colors duration-300 hover:border-cobalt-400/60 hover:text-cobalt-200"
          >
            <Navigation className="h-4 w-4" strokeWidth={2.25} />
            Como chegar
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.1, ease: easeOut }}
          className="min-h-[320px] overflow-hidden rounded-2xl border border-white/8 lg:min-h-full"
        >
          <iframe
            title="Localização da Carraro Centro Automotivo no Google Maps"
            src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
            className="h-full min-h-[320px] w-full grayscale invert-[0.92] contrast-[0.9] lg:min-h-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>
      </div>
    </section>
  )
}
