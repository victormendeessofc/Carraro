import { MapPin, Clock, Navigation } from 'lucide-react'
import { business, hours } from '../data/content'
import useReveal from '../hooks/useReveal'

const mapQuery = encodeURIComponent(
  `${business.address.street}, ${business.address.neighborhood}, ${business.address.city}, ${business.address.zip}`,
)

export default function Location() {
  // O mapa do Google é pesado: só começa a carregar quando a seção está a ~1 tela de distância,
  // para não disputar a internet com o carro do início da página.
  const [mapRef, nearMap] = useReveal('900px 0px 900px 0px')

  return (
    <section id="localizacao" className="bg-graphite-900 py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-6 px-6 lg:grid-cols-12 lg:gap-8 lg:px-10">
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <h2 className="font-display text-[2rem] font-semibold leading-[1.08] tracking-[-0.035em] text-mist-50 sm:text-5xl">
              Venha ver de perto.
            </h2>

            <div className="mt-10 flex gap-4">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-400" strokeWidth={1.75} aria-hidden />
              <p className="text-base leading-relaxed text-mist-200">
                {business.address.street}
                <br />
                {business.address.neighborhood}, {business.address.city}
                <br />
                <span className="font-mono text-sm text-mist-300">{business.address.zip}</span>
              </p>
            </div>

            <div className="mt-8 flex gap-4">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand-400" strokeWidth={1.75} aria-hidden />
              <dl className="grid grid-cols-[auto_auto] gap-x-6 gap-y-2 text-base">
                {hours.map((h) => (
                  <div key={h.days} className="contents">
                    <dt className="text-mist-200">{h.days}</dt>
                    <dd className="font-mono text-sm leading-6 text-mist-100">{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <a
            href={business.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost mt-10 self-start px-7"
          >
            <Navigation className="h-4 w-4" strokeWidth={2.25} aria-hidden />
            Como chegar
          </a>
        </div>

        <div
          ref={mapRef}
          className="min-h-[340px] overflow-hidden rounded-2xl border border-white/[0.08] bg-graphite-850 lg:col-span-7 lg:min-h-[480px]"
        >
          {nearMap && (
            <iframe
              title="Localização da Carraro Centro Automotivo no Google Maps"
              src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
              className="h-full min-h-[340px] w-full grayscale invert-[0.92] contrast-[0.9] lg:min-h-[480px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          )}
        </div>
      </div>
    </section>
  )
}
