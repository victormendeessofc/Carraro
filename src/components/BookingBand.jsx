import { MessageCircle, Phone } from 'lucide-react'
import { business, whatsappUrl } from '../data/content'
import useReveal from '../hooks/useReveal'

// Fechamento escuro com a foto real da oficina de ponta a ponta (referências:
// Q-Refinish e Marque Auto Atelier). O azul da marca fica só no botão.
export default function BookingBand() {
  const [ref, inView] = useReveal('0px 0px -20% 0px')

  return (
    <section
      id="contato"
      ref={ref}
      className="relative isolate overflow-hidden bg-graphite-950"
    >
      {/* A foto original tem 651px de largura: no desktop ocupa só a metade direita
          (perto do tamanho real) e se funde no preto, em vez de esticar e borrar. */}
      <div
        className={`close-photo absolute inset-y-0 right-0 -z-10 w-full lg:w-[52%] ${
          inView ? 'is-in' : ''
        }`}
      >
        <img
          src="/images/oficina-atelier.webp"
          srcSet="/images/oficina-atelier-480.webp 480w, /images/oficina-atelier.webp 651w"
          sizes="(min-width: 1024px) 52vw, 100vw"
          alt="Camaro laranja dentro da oficina da Carraro, sob o teto de luzes hexagonais"
          loading="lazy"
          className="h-full w-full object-cover object-[50%_40%]"
        />
        <div className="absolute inset-0 bg-graphite-950/45 lg:bg-graphite-950/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-graphite-950 via-graphite-950/70 to-transparent lg:bg-gradient-to-r lg:from-graphite-950 lg:via-graphite-950/30 lg:to-transparent" />
      </div>

      <div className="mx-auto flex min-h-[88svh] max-w-7xl flex-col justify-end px-6 py-24 lg:min-h-[760px] lg:justify-center lg:px-10">
        <div className="max-w-2xl">
          <h2 className="font-display text-[2.2rem] font-semibold leading-[1.04] tracking-[-0.035em] text-mist-50 sm:text-5xl lg:text-[4rem]">
            Seu carro merece esse cuidado. Agende pelo{' '}
            <span className="font-serif text-[1.1em] font-medium italic tracking-normal text-brand-400">
              WhatsApp.
            </span>
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-mist-200 lg:text-lg">
            Conte o modelo do carro e o serviço que procura. Atendimento de segunda a
            sábado na {business.address.street}, {business.address.neighborhood}.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary px-8"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={2.25} aria-hidden />
              Chamar no WhatsApp
            </a>
            <a href={`tel:+${business.phoneE164}`} className="btn btn-ghost px-7 font-mono">
              <Phone className="h-4 w-4" strokeWidth={2.25} aria-hidden />
              {business.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
