import { useRef, useState } from 'react'
import { useMotionValueEvent, useScroll } from 'framer-motion'
import { Users, ShieldCheck, Focus, Building2 } from 'lucide-react'
import { differentiators } from '../data/content'

const icons = { Users, ShieldCheck, Focus, Building2 }

const statement =
  'Não é sobre lavar rápido. É sobre devolver o carro em um estado que o dono reconhece como seu, só que melhor.'
const words = statement.split(' ')

export default function About() {
  const ref = useRef(null)
  const [lit, setLit] = useState(0)

  // Momento da página: a frase se acende palavra por palavra enquanto passa pela tela.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] })
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setLit(Math.round(Math.min(1, Math.max(0, v)) * words.length))
  })

  return (
    <section id="sobre" className="bg-graphite-950 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <h2
          ref={ref}
          aria-label={statement}
          className="max-w-5xl font-display text-[1.9rem] font-medium leading-[1.18] tracking-[-0.03em] sm:text-5xl lg:text-[3.6rem]"
        >
          {words.map((w, i) => (
            <span key={i} aria-hidden className={`lit-word ${i < lit ? 'is-lit' : ''}`}>
              {w}{' '}
            </span>
          ))}
        </h2>

        <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-10">
          <p className="max-w-md text-base leading-relaxed text-mist-300 lg:col-span-4">
            A Carraro Centro Automotivo nasceu para atender quem já entende do que o
            carro é capaz e não abre mão do acabamento. Trabalhamos com processos claros,
            produtos de linha alta e uma equipe que executa com a mesma exigência de quem
            escolheu o veículo.
          </p>

          <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {differentiators.map((item) => {
              const Icon = icons[item.icon]
              return (
                <li key={item.title} className="border-t border-white/10 pt-6">
                  <h3 className="flex items-center gap-3 text-base font-semibold text-mist-50">
                    <Icon className="h-5 w-5 shrink-0 text-brand-400" strokeWidth={1.75} aria-hidden />
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-mist-300">{item.description}</p>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
