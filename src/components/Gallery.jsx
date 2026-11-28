import { motion } from 'framer-motion'

const easeOut = [0.16, 1, 0.3, 1]

const photos = [
  {
    src: '/images/fachada-bmw.png',
    alt: 'Fachada da Carraro Centro Automotivo, com BMW X2 estacionado na entrada',
    span: 'sm:col-span-2 sm:row-span-2',
    aspect: 'aspect-[16/11]',
  },
  {
    src: '/images/fachada-audi.png',
    alt: 'Fachada da Carraro Centro Automotivo, com Audi RS5 estacionado na entrada',
    span: '',
    aspect: 'aspect-[3/4]',
  },
  {
    src: '/images/fachada-honda.png',
    alt: 'Fachada da Carraro Centro Automotivo, com Honda estacionado na entrada',
    span: '',
    aspect: 'aspect-[3/4]',
  },
]

export default function Gallery() {
  return (
    <section className="bg-graphite-950 py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: easeOut }}
          className="max-w-2xl font-display text-4xl leading-tight text-mist-50 sm:text-5xl"
        >
          Você vê a diferença assim que chega.
        </motion.h2>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:[grid-auto-flow:dense]">
          {photos.map((photo, index) => (
            <motion.div
              key={photo.src}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: easeOut }}
              className={`overflow-hidden rounded-2xl border border-white/8 ${photo.span}`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className={`h-full w-full object-cover ${photo.aspect}`}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
