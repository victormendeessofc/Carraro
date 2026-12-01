import useReveal from '../hooks/useReveal'

const photos = [
  {
    name: 'fachada-bmw',
    small: true,
    w: 721,
    alt: 'Fachada da Carraro Centro Automotivo com um BMW estacionado na entrada',
  },
  {
    name: 'fachada-audi',
    small: true,
    w: 510,
    alt: 'Fachada da Carraro Centro Automotivo com um Audi preto estacionado na entrada',
  },
  {
    name: 'fachada-honda',
    small: false,
    alt: 'Fachada da Carraro Centro Automotivo com um Honda preto estacionado na entrada',
  },
]

// Segundo momento da página: as três fotos da fachada se revelam de baixo para cima,
// em sequência, quando a galeria entra na tela.
export default function Gallery() {
  const [ref, inView] = useReveal()

  return (
    <section aria-labelledby="galeria-titulo" className="bg-graphite-900 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <h2
          id="galeria-titulo"
          className="max-w-3xl font-display text-[2rem] font-semibold leading-[1.08] tracking-[-0.035em] text-mist-50 sm:text-5xl"
        >
          Você vê a diferença assim que{' '}
          <span className="font-serif text-[1.1em] font-medium italic tracking-normal text-brand-400">
            chega.
          </span>
        </h2>

        <div
          ref={ref}
          className="-mx-6 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:mt-16 lg:gap-6"
        >
          {photos.map((p, i) => (
            <div
              key={p.name}
              className={`reveal aspect-[4/5] w-[78%] shrink-0 snap-start overflow-hidden rounded-2xl bg-graphite-800 sm:w-auto ${
                inView ? 'is-in' : ''
              }`}
              style={{ transitionDelay: `${i * 110}ms` }}
            >
              <img
                src={`/images/${p.name}.webp`}
                srcSet={
                  p.small
                    ? `/images/${p.name}-480.webp 480w, /images/${p.name}.webp ${p.w}w`
                    : undefined
                }
                sizes="(min-width: 640px) 33vw, 78vw"
                alt={p.alt}
                loading="lazy"
                className="h-full w-full object-cover object-[50%_35%]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
