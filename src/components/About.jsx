import { motion } from 'framer-motion'
import { Users, ShieldCheck, Focus, Building2 } from 'lucide-react'
import { differentiators } from '../data/content'

const icons = { Users, ShieldCheck, Focus, Building2 }

const easeOut = [0.16, 1, 0.3, 1]

export default function About() {
  return (
    <section id="sobre" className="relative bg-graphite-950 py-28 lg:py-36">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: easeOut }}
        >
          <h2 className="font-display text-4xl leading-tight text-mist-50 sm:text-5xl">
            Cada carro que entra aqui sai tratado como referência.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-mist-300">
            A Carraro Centro Automotivo nasceu para atender quem já entende do
            que o carro é capaz e não abre mão do acabamento. Trabalhamos com
            processos claros, produtos de linha alta e uma equipe que executa
            com a mesma exigência de quem escolheu o veículo.
          </p>
          <p className="mt-4 text-base leading-relaxed text-mist-300">
            Não é sobre lavar rápido. É sobre devolver o carro em um estado que
            o dono reconhece como seu, só que melhor.
          </p>
        </motion.div>

        <div className="divide-y divide-white/10 border-t border-white/10">
          {differentiators.map((item, index) => {
            const Icon = icons[item.icon]
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6, delay: index * 0.08, ease: easeOut }}
                className="group flex items-start gap-5 py-7"
              >
                <Icon
                  className="mt-1 h-6 w-6 shrink-0 text-cobalt-400 transition-transform duration-300 group-hover:scale-110"
                  strokeWidth={1.75}
                />
                <div>
                  <h3 className="font-display text-xl text-mist-50">{item.title}</h3>
                  <p className="mt-1.5 max-w-md text-sm leading-relaxed text-mist-300">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
