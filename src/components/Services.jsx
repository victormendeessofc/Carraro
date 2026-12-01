import { ArrowUpRight } from 'lucide-react'
import { services, whatsappFor } from '../data/content'

// Serviços como ficha técnica: uma linha por serviço, cada uma já abre o WhatsApp
// com o orçamento daquele serviço. Sem cartões vazios esperando foto.
export default function Services() {
  return (
    <section id="servicos" className="bg-graphite-950 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 className="font-display text-[2rem] font-semibold leading-[1.08] tracking-[-0.035em] text-mist-50 sm:text-5xl lg:col-span-8">
            Serviços pensados para cada camada do carro.
          </h2>
          <p className="max-w-sm text-base leading-relaxed text-mist-300 lg:col-span-4 lg:justify-self-end">
            Escolha o serviço e peça o orçamento direto no WhatsApp.
          </p>
        </div>

        <ul className="mt-12 border-t border-white/10 lg:mt-16">
          {services.map((s) => (
            <li key={s.title} className="border-b border-white/10">
              <a
                href={whatsappFor([s.msg])}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid gap-3 py-7 transition-colors duration-200 hover:bg-white/[0.025] sm:grid-cols-12 sm:items-center sm:gap-6 lg:py-8"
              >
                <span className="sm:col-span-5">
                  <span className="block font-display text-xl font-medium tracking-[-0.02em] text-mist-50 lg:text-2xl">
                    {s.title}
                  </span>
                  {s.subtitle && (
                    <span className="mt-2 block font-mono text-xs uppercase tracking-[0.14em] text-brand-400">
                      {s.subtitle}
                    </span>
                  )}
                </span>
                <span className="max-w-md text-[0.95rem] leading-relaxed text-mist-300 sm:col-span-5">
                  {s.description}
                </span>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-400 sm:col-span-2 sm:justify-self-end">
                  Orçamento
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={2.25}
                    aria-hidden
                  />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
