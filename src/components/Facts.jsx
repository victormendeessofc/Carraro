import { business, services } from '../data/content'

// Faixa logo abaixo do hero, só com fatos que o cliente já confirmou (PRODUCT.md).
// A nota do Google já aparece no hero, por isso não se repete aqui.
// Pendente com o cliente: anos de atuação, garantia do PPF e da película, prazo médio.
const facts = [
  { value: business.clientsServed, label: 'clientes atendidos' },
  { value: String(services.length), label: 'serviços de proteção e estética' },
  { value: 'Seg a Sáb', label: 'atendimento de segunda a sábado' },
  { value: 'BH', label: `${business.address.neighborhood}, Belo Horizonte` },
]

export default function Facts() {
  return (
    <section aria-label="A Carraro em números" className="border-y border-white/[0.07] bg-graphite-900">
      <dl className="mx-auto grid max-w-7xl grid-cols-2 px-6 lg:grid-cols-4 lg:px-10">
        {facts.map((f, i) => (
          <div
            key={f.label}
            className={`py-8 lg:py-10 ${i % 2 === 1 ? 'pl-6' : 'pr-6'} ${
              i > 1 ? 'border-t border-white/[0.07] lg:border-t-0' : ''
            } lg:px-8 lg:first:pl-0 ${i > 0 ? 'lg:border-l lg:border-white/[0.07]' : ''} ${
              i % 2 === 1 ? 'border-l border-white/[0.07]' : ''
            }`}
          >
            <dt className="sr-only">{f.label}</dt>
            <dd>
              <span className="block whitespace-nowrap font-display text-[1.35rem] font-semibold tracking-[-0.03em] text-mist-50 sm:text-[1.7rem] lg:text-[2.2rem]">
                {f.value}
              </span>
              <span className="mt-2 block text-sm text-mist-300">{f.label}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
